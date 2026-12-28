#!/bin/bash
# Paste this service's UUID from scutil --nc list between the quotes.
service='PASTE-UUID-HERE'
value=$(LC_ALL=C /usr/sbin/scutil --nc status "$service" 2>/dev/null | /usr/bin/awk 'NR == 1 {print}')
case "$value" in
    Connected) label='VPN on'; detail='The selected profile is connected.' ;;
    Disconnected) label='VPN off'; detail='The selected profile is disconnected.' ;;
    Connecting) label='Joining'; detail='macOS is establishing the connection.' ;;
    Disconnecting) label='Leaving'; detail='macOS is closing the connection.' ;;
    *) label='VPN ?'; value='Unavailable'; detail='Check the service ID against scutil --nc list.' ;;
esac
printf '{"icon":"shield","text":"%s","menu":{"text":"Selected VPN profile","items":[{"title":"%s","detail":"%s","icon":"shield"}]}}\n' "$label" "$value" "$detail"
