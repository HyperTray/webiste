#!/bin/bash
# Set to a hardware interface such as en0 to show that interface on a VPN.
interface_override=''
interface=$interface_override
if [[ -z $interface ]]; then
    interface=$(/sbin/route -n get -inet default 2>/dev/null | /usr/bin/awk '/interface:/ {print $2; exit}')
fi
ip=''
if [[ $interface =~ ^en[0-9]+$ ]]; then
    ip=$(/usr/sbin/ipconfig getifaddr "$interface" 2>/dev/null)
fi
if [[ ! $ip =~ ^([0-9]{1,3}\.){3}[0-9]{1,3}$ ]]; then
    if [[ ${1:-} == copy ]]; then echo "No LAN IPv4 address to copy" >&2; exit 1; fi
    printf '%s\n' '{"icon":"network","text":"No LAN IP","menu":{"text":"No IPv4 address on the selected Ethernet or Wi-Fi interface."}}'
    exit 0
fi
if [[ ${1:-} == copy ]]; then
    printf '%s' "$ip" | /usr/bin/pbcopy || exit 1
    printf 'status: Copied %s\n' "$ip"
else
    printf '{"icon":"network","text":"LAN IP","menu":{"actions":[{"id":"copy","title":"Copy IPv4 address"}],"items":[{"title":"%s","detail":"Local IPv4 on %s","icon":"network"}]}}\n' "$ip" "$interface"
fi
