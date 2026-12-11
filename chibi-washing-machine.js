// Asset: chibi_washing_machine | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized front-loading washing machine (vinyl toy aesthetic) with rotating drum and functional door hinge.

export const meta = {
    id: 'chibi_washing_machine',
    name: 'Chibi Washing Machine',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'appliance', 'water_ports'],
    sceneTags: ['washing_machine', 'appliance', 'factory', 'machinery', 'household', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'retro_mint', options: ['retro_mint', 'industrial_grey', 'bubbly_pink'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumSpinSpeed: { type: 'number', group: 'proportion', default: 24, min: 10, max: 60, step: 5 },
        hasTopDetergentDrawer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retro Mint Washer', values: { colorway: 'retro_mint', accentColor: '', drumSpinSpeed: 24, hasTopDetergentDrawer: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Industrial', values: { colorway: 'industrial_grey', accentColor: '', drumSpinSpeed: 15, hasTopDetergentDrawer: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bubbly Washer', values: { colorway: 'bubbly_pink', accentColor: '', drumSpinSpeed: 45, hasTopDetergentDrawer: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Clean Cycle', values: { colorway: 'retro_mint', accentColor: '#00E5FF', drumSpinSpeed: 30, hasTopDetergentDrawer: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Cyber Washer', values: { colorway: 'industrial_grey', accentColor: '#FF9E2C', drumSpinSpeed: 50, hasTopDetergentDrawer: true, nightMode: true, scale: 1.0 } }
    },
    relatedAssets: ['chibi_dryer_unit', 'chibi_laundry_basket', 'chibi_steam_iron', 'industrial_drain_pipe'],
    trademarkNotice: 'OpenPoly3D (c) 2026'
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeOffsetGroup,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with solid defaults
    const colorway = pick(options.colorway, ['retro_mint', 'industrial_grey', 'bubbly_pink'], 'retro_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumSpinSpeed = clampInt(options.drumSpinSpeed, 10, 60, 24);
    const hasTopDetergentDrawer = options.hasTopDetergentDrawer !== undefined ? Boolean(options.hasTopDetergentDrawer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumSpinSpeed, hasTopDetergentDrawer, nightMode, scale: S });

    // Custom Palettes matching Pop Mart / Vinyl Chibi art bible (60-30-10 rule)
    const PALETTES = {
        retro_mint: { body: '#A2E3C4', trim: '#F7FFF7', drum: '#B8C4D0', metal: '#D4A24C', glow: '#00E5FF' },
        industrial_grey: { body: '#4A5260', trim: '#2E333B', drum: '#B8C4D0', metal: '#B8C4D0', glow: '#FF9E2C' },
        bubbly_pink: { body: '#FFB5C5', trim: '#FFF0F5', drum: '#DCE4EC', metal: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.retro_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        width: 0.85 * S,
        height: 0.95 * S,
        depth: 0.80 * S,
        cornerR: 0.06 * S,
        centerDrumY: 0.45 * S,
        rDrum: 0.28 * S,
        rDoor: 0.32 * S
    });

    // PBR Roughness & Material Setup
    const matBody = makeMat('mat_washer_body', 'primary_surface', { color: pal.body, roughness: 0.35, metalness: 0.05, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_washer_trim', 'secondary_trim', { color: pal.trim, roughness: 0.42, metalness: 0.02 });
    const matDrum = makeMat('mat_washer_drum', 'metal_hardware', { color: pal.drum, roughness: 0.22, metalness: 0.58, aoAxis: 'radial_z' });
    const matHardware = makeMat('mat_washer_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.55 });
    const matGlass = makeMat('mat_washer_glass', 'glass_clear', { color: '#E0F7FA', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.45 });
    const matGlow = makeMat('mat_washer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.retro_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_washer_body) matByName.mat_washer_body.color.set(p.body);
        if (matByName.mat_washer_trim) matByName.mat_washer_trim.color.set(p.trim);
        if (matByName.mat_washer_drum) matByName.mat_washer_drum.color.set(p.drum);
        if (matByName.mat_washer_metal) matByName.mat_washer_metal.color.set(p.metal);
        if (matByName.mat_washer_beacon) {
            matByName.mat_washer_beacon.color.set(g);
            setDayEmissive(matByName.mat_washer_beacon, g, 0.25);
            setNightEmissive(matByName.mat_washer_beacon, g, 1.45);
        }
    });

    // 1. Primary Mesh: Main Cabinet Body
    const mainCabinetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.height, L.depth, L.cornerR, 2, 2.5));
    const mainCabinet = markNamedPart(makeMesh('washer_cabinet_body', mainCabinetGeo, matBody));
    mainCabinet.position.set(0, L.height * 0.5, 0);
    animGroup.add(mainCabinet);
    mainCabinetGeo.dispose();

    // Plinth/Base Rim
    const baseGeo = makeRoundedBox(L.width + 0.02 * S, 0.06 * S, L.depth + 0.02 * S, 0.02 * S, 1, 2.2);
    const baseRim = makeMesh('washer_base_rim', baseGeo, matTrim);
    baseRim.position.set(0, 0.03 * S, 0);
    animGroup.add(baseRim);
    baseGeo.dispose();

    // 2. Control Panel Header
    const controlPanelGeo = makeRoundedBox(L.width - 0.01 * S, 0.14 * S, 0.12 * S, 0.02 * S, 2, 2.3);
    const controlPanel = makeMesh('washer_control_panel', controlPanelGeo, matTrim);
    controlPanel.position.set(0, L.height - 0.07 * S, L.depth * 0.5 - 0.04 * S);
    animGroup.add(controlPanel);
    controlPanelGeo.dispose();

    // Dial Decal & Control Details
    const matScreen = makeCanvasDecal('mat_washer_screen', (ctx, w, h) => {
        ctx.fillStyle = '#11151D';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 36px monospace';
        ctx.fillText('0:42', w * 0.15, h * 0.55);
        // Stylized Wave/Cycle Icons
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let x = w * 0.6; x <= w * 0.9; x += 10) {
            const y = h * 0.5 + Math.sin(x * 0.08) * 15;
            if (x === w * 0.6) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }, { width: 256, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('washer_digital_screen', controlPanel, matScreen, [0.24 * S, 0.08 * S], { face: '+z', offsetUV: [0.12 * S, 0], surfaceOffset: 0.005 * S, parent: animGroup });

    // Stylized Tactile Dial Knob
    const dialRimGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.02 * S], [0.035 * S, 0.03 * S], [0, 0.03 * S]], 12);
    dialRimGeo.rotateX(Math.PI * 0.5);
    const dialKnob = makeMesh('washer_dial_knob', dialRimGeo, matHardware);
    dialKnob.position.set(-0.18 * S, L.height - 0.07 * S, L.depth * 0.5 + 0.02 * S);
    dialKnob.rotation.z = -0.45; // Stylized preset rotation
    animGroup.add(dialKnob);
    dialRimGeo.dispose();

    // 3. Detergent Drawer (Optional structure knob)
    if (hasTopDetergentDrawer) {
        const drawerGeo = makeRoundedBox(0.24 * S, 0.08 * S, 0.02 * S, 0.01 * S, 1, 2.5);
        const drawer = makeMesh('washer_detergent_drawer', drawerGeo, matTrim);
        drawer.position.set(-0.16 * S, L.height - 0.07 * S, L.depth * 0.5 + 0.01 * S);
        animGroup.add(drawer);
        drawerGeo.dispose();

        const handleGeo = makeRoundedBox(0.08 * S, 0.015 * S, 0.015 * S, 0.004 * S, 1, 2.0);
        const handle = makeMesh('washer_drawer_handle', handleGeo, matHardware);
        handle.position.set(-0.16 * S, L.height - 0.07 * S, L.depth * 0.5 + 0.02 * S);
        animGroup.add(handle);
        handleGeo.dispose();
    }

    // Status Indicator LED Glow
    const statusLedGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const statusLed = makeMesh('washer_status_led', statusLedGeo, matGlow, false);
    statusLed.position.set(0.32 * S, L.height - 0.04 * S, L.depth * 0.5 + 0.018 * S);
    animGroup.add(statusLed);

    // 4. Rotary Mechanism: Inner Drum
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.centerDrumY, 0.04 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: drumSpinSpeed, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Sculpt Outer Drum Cylindrical Ring & Ribs
    const drumGeo = makeLatheProfile([[L.rDrum - 0.02 * S, -0.18 * S], [L.rDrum, -0.18 * S], [L.rDrum, 0.16 * S], [L.rDrum - 0.02 * S, 0.16 * S], [0, 0.16 * S]], 16);
    drumGeo.rotateX(Math.PI * 0.5);
    const innerDrum = makeMesh('washer_inner_drum', drumGeo, matDrum);
    gearPivot.add(innerDrum);
    drumGeo.dispose();

    // Inner Agitator Paddles (inside drum)
    const paddleGeo = makeRoundedBox(0.03 * S, 0.04 * S, 0.24 * S, 0.008 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI * 2) / 3;
        const paddleOffset = makeOffsetGroup(gearPivot, `paddle_offset_${i}`, {
            rot: [0, 0, ang],
            pos: [Math.sin(ang) * (L.rDrum - 0.04 * S), Math.cos(ang) * (L.rDrum - 0.04 * S), -0.01 * S]
        });
        paddleOffset.add(makeMesh(`washer_drum_paddle_${i}`, paddleGeo, matTrim));
    }
    paddleGeo.dispose();

    // 5. Door Assembly (Outer frame, glass window, and latch)
    const doorRingGeo = makeLatheProfile([[L.rDrum + 0.01 * S, -0.035 * S], [L.rDoor, -0.035 * S], [L.rDoor, 0.035 * S], [L.rDrum + 0.01 * S, 0.035 * S]], 18);
    doorRingGeo.rotateX(Math.PI * 0.5);

    // Pivot for Functional Hinged Door Opening (Y-Axis Swing)
    const doorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-L.rDoor - 0.01 * S, L.centerDrumY, L.depth * 0.5 + 0.01 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 135] }
    }));

    const doorOffsetGroup = makeOffsetGroup(doorPivot, 'door_frame_offset', {
        rot: [0, 0, 0],
        pos: [L.rDoor + 0.01 * S, 0, 0]
    });

    const doorFrame = makeMesh('washer_door_frame', doorRingGeo, matTrim);
    doorOffsetGroup.add(doorFrame);
    doorRingGeo.dispose();

    const doorGlassGeo = new THREE.SphereGeometry(L.rDrum + 0.02 * S, 14, 10);
    doorGlassGeo.scale(1.0, 1.0, 0.15); // Flattened dome
    const doorGlass = makeMesh('washer_door_glass', doorGlassGeo, matGlass, false);
    doorGlass.position.set(0, 0, 0.01 * S);
    doorOffsetGroup.add(doorGlass);
    doorGlassGeo.dispose();

    // Styled Chrome Handle/Latch on Door Frame (opposite of hinge)
    const latchGeo = makeRoundedBox(0.04 * S, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const latch = makeMesh('washer_door_latch', latchGeo, matHardware);
    latch.position.set(L.rDoor - 0.01 * S, 0, 0.015 * S);
    doorOffsetGroup.add(latch);
    latchGeo.dispose();

    // Decorative Feet
    const footGeo = makeLatheProfile([[0.04 * S, 0], [0.03 * S, -0.04 * S], [0, -0.04 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`washer_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.width * 0.40), 0, sz * (L.depth * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Back Panel Utility Inlets/Outlets (Water Ports)
    addSocket('port_a', animGroup, [-0.22 * S, 0.35 * S, -L.depth * 0.5 - 0.005 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] }); // Cold Water
    addSocket('port_b', animGroup, [0.22 * S, 0.35 * S, -L.depth * 0.5 - 0.005 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });  // Drainage

    // Colliders (Cabinet main body structure)
    addAutoCollider(animGroup, { name: 'col_washer_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}