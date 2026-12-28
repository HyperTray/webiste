#!/bin/bash
set -eo pipefail
export LC_ALL=C

# The first report establishes a baseline. The second covers the sampling interval.
/usr/bin/top -F -R -l 2 -s 1 -n 5 -o cpu -stats pid,cpu,command |
/usr/bin/perl -MJSON::PP -MEncode=decode -e '
    use strict;
    use warnings;
    my ($reports, $busy, @processes);
    while (<STDIN>) {
        ++$reports if /^Processes:/;
        next unless ($reports // 0) == 2;
        if (/^CPU usage:.*?([\d.]+)% idle/) {
            $busy = sprintf("%.0f%%", 100 - $1);
        } elsif (/^\s*(\d+)\s+([\d.]+)\s+(.+?)\s*$/) {
            push @processes, [$1, $2, $3];
        }
    }
    die "Could not read the CPU sample\n" unless defined $busy && @processes;

    # top shortens long names. ps can supply the full executable name for each PID.
    my %names;
    if (open my $ps, "-|", "/bin/ps", "-Ac", "-o", "pid=,comm=") {
        while (<$ps>) {
            $names{$1} = $2 if /^\s*(\d+)\s+(.+?)\s*$/;
        }
        close $ps;
    }
    my @items;
    for my $process (@processes) {
        my ($pid, $cpu, $short_name) = @$process;
        my $name = decode("UTF-8", $names{$pid} // $short_name);
        push @items, { title => "$cpu%  $name", detail => "PID $pid" };
    }
    print encode_json({
        icon => "cpu", text => $busy,
        menu => {
            text => "$busy of total CPU in use",
            items => \@items,
            actions => [{ id => "activity", title => "Open Activity Monitor" }]
        }
    });
'
