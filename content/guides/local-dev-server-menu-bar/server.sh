#!/bin/bash
set -eu
url="http://127.0.0.1:5173/"

if [[ ${1:-} == open-preview ]]; then
    /usr/bin/open "$url"
    echo "status: Opened preview URL"
    exit 0
fi

if code=$(/usr/bin/curl --noproxy '*' --silent --output /dev/null \
        --max-time 2 --write-out '%{http_code}' "$url"); then
    label="HTTP $code"
    detail="The server returned a response."
else
    label="No reply"
    detail="Could not finish the request within two seconds. Check the port and server."
fi
/usr/bin/perl -MJSON::PP -e '
    my ($label, $url, $detail) = @ARGV;
    print encode_json({
        icon => "monitor", text => $label,
        menu => {text => $detail, items => [{title => $url, detail => $label}],
                 actions => [{id => "preview", title => "Open local preview"}]}
    });
' -- "$label" "$url" "$detail"
