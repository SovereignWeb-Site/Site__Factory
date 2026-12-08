#!/bin/bash
cd /home/user/Site__Factory/requests/F-0028/delivery/production/cuts/lab-locations
python3 -I run_range.py smash 220 205 370 190 250 > /tmp/claude-0/s/535252526508/scratchpad/r_smash.log 2>&1
python3 -I comp.py > /tmp/claude-0/s/535252526508/scratchpad/comp.log 2>&1 &
python3 -I run_range.py bandeja 487 400 600 442 532 > /tmp/claude-0/s/535252526508/scratchpad/r_bandeja.log 2>&1
python3 -I run_range.py vibora 705 660 819 660 747 > /tmp/claude-0/s/535252526508/scratchpad/r_vibora.log 2>&1
python3 -I run_range.py gancho 930 820 994 888 975 > /tmp/claude-0/s/535252526508/scratchpad/r_gancho.log 2>&1
wait
