// Asset: smoke_canister | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical Smoke Canister (M18-style vinyl_chibi pickup with hinged safety spoon, pull-pin, top vents & night LED)
export const meta = {
    id: 'smoke_canister',
    name: 'Tactical Smoke Canister',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'throwable_tactical', 'smoke_emitter'],
    sceneTags: ['smoke', 'canister', 'grenade', 'tactical', 'military', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        smokeType: { type: 'select', group: 'style', default: 'tactical_green', options: ['tactical_green', 'signal_amber', 'hazard_crimson', 'cryo_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasProtectiveCage: { type: 'boolean', group: 'structure', default: true },
        hasPullPin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'M18 Tactical Green', values: { smokeType: 'tactical_green', accentColor: '', bodyHeight: 0.36, hasProtectiveCage: true, hasPullPin: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Signal Amber', values: { smokeType: 'signal_amber', accentColor: '', bodyHeight: 0.28, hasProtectiveCage: false, hasPullPin: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Crimson', values: { smokeType: 'hazard_crimson', accentColor: '', bodyHeight: 0.44, hasProtectiveCage: true, hasPullPin: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Cryo Armed', values: { smokeType: 'cryo_cyan', accentColor: '#00E5FF', bodyHeight: 0.36, hasProtectiveCage: true, hasPullPin: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spent Bare Canister', values: { smokeType: 'hazard_crimson', accentColor: '#FF9E2C', bodyHeight: 0.32, hasProtectiveCage: false, hasPullPin: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_flashbang_grenade', 'military_ammo_crate', 'emergency_signal_flare', 'field_medkit_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, inferPropVfxRoleProfile,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const smokeType = pick(options.smokeType, ['tactical_green', 'signal_amber', 'hazard_crimson', 'cryo_cyan'], 'tactical_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.28, 0.44, 0.36);
    const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
    const hasPullPin = options.hasPullPin !== undefined ? Boolean(options.hasPullPin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ smokeType, accentColor, bodyHeight, hasProtectiveCage, hasPullPin, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_green: { body: '#4A5D4E', stripe: '#3B8C5A', rubber: '#2C3138', steel: '#B4C0CC', brass: '#D4A24C', glow: '#4ADE80', code: 'M18-GRN' },
        signal_amber: { body: '#525964', stripe: '#E09F3E', rubber: '#2B2F36', steel: '#BCC6D0', brass: '#D4A24C', glow: '#FF9E2C', code: 'M18-AMB' },
        hazard_crimson: { body: '#464C56', stripe: '#C93B4B', rubber: '#2A2D34', steel: '#B0BAC4', brass: '#D8A852', glow: '#FF3B6B', code: 'M18-RED' },
        cryo_cyan: { body: '#3B4A5A', stripe: '#2F6FD6', rubber: '#252B33', steel: '#C2CED9', brass: '#C8A458', glow: '#00E5FF', code: 'M18-CRYO' }
    };
    const pal = PALETTES[smokeType] || PALETTES.tactical_green;
    const glowHex = resolveHex(accentColor, pal.glow);
    const stripeHex = resolveHex(accentColor, pal.stripe);

    const L = strictLayout({
        S,
        rBody: 0.104 * S,
        bodyH: bodyHeight * S,
        baseH: 0.032 * S,
        fuseH: 0.084 * S,
        rFuse: 0.038 * S,
        rVent: 0.017 * S,
        rRing: 0.036 * S
    });

    const matBody = makeMat('mat_canister_body', 'primary_surface', {
        color: pal.body, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_canister_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.42, metalness: 0.06
    });
    const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_canister_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkMetal = makeMat('mat_canister_dark', 'metal_hardware', {
        color: '#2F353D', roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
        color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_canister_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.smokeType] || PALETTES.tactical_green;
        const g = rHex(applied.accentColor, p.glow);
        const st = rHex(applied.accentColor, p.stripe);
        if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
        if (matByName.mat_canister_stripe) matByName.mat_canister_stripe.color.set(st);
        if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
        if (matByName.mat_canister_steel) matByName.mat_canister_steel.color.set(p.steel);
        if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
        if (matByName.mat_canister_glow) {
            matByName.mat_canister_glow.color.set(g);
            setDayEmissive(matByName.mat_canister_glow, g, 0.35);
            setNightEmissive(matByName.mat_canister_glow, g, 1.55);
        }
    });

    // Primary Canister Shell (watertight closed lathe)
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBody * 0.90, 0], [L.rBody, 0.016 * S],
        [L.rBody, L.bodyH * 0.22], [L.rBody * 0.975, L.bodyH * 0.24], [L.rBody, L.bodyH * 0.26],
        [L.rBody, L.bodyH * 0.74], [L.rBody * 0.975, L.bodyH * 0.76], [L.rBody, L.bodyH * 0.78],
        [L.rBody, L.bodyH - 0.018 * S], [L.rBody * 0.88, L.bodyH], [0, L.bodyH]
    ], 20));
    const bodyMesh = markNamedPart(makeMesh('canister_main_body', bodyGeo, matBody));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Base Rubberized Plinth Boot (stepped outward to prevent coplanar overlap)
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBody * 0.96, 0], [L.rBody + 0.010 * S, 0.008 * S],
        [L.rBody + 0.010 * S, L.baseH], [L.rBody - 0.004 * S, L.baseH + 0.006 * S],
        [0, L.baseH + 0.006 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_base_boot', baseGeo, matRubber)));
    baseGeo.dispose();

    // Top Rolled Steel Chime
    const chimeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody - 0.004 * S, L.bodyH - 0.022 * S],
        [L.rBody + 0.009 * S, L.bodyH - 0.016 * S],
        [L.rBody + 0.009 * S, L.bodyH + 0.008 * S],
        [L.rBody * 0.90, L.bodyH + 0.014 * S],
        [L.rBody * 0.78, L.bodyH + 0.004 * S],
        [L.rBody * 0.78, L.bodyH - 0.012 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('canister_top_chime', chimeGeo, matSteel)));
    chimeGeo.dispose();

    // Upper High-Vis Smoke Identification Band (stepped +5mm proud of rBody)
    const bandY0 = L.bodyH * 0.58;
    const bandY1 = L.bodyH * 0.75;
    const stripeGeo = makeLatheProfile([
        [L.rBody - 0.002 * S, bandY0], [L.rBody + 0.005 * S, bandY0 + 0.004 * S],
        [L.rBody + 0.005 * S, bandY1 - 0.004 * S], [L.rBody - 0.002 * S, bandY1]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('canister_smoke_band', stripeGeo, matStripe)));
    stripeGeo.dispose();

    // Lower Structural Crimp Ring
    const crimpY0 = L.bodyH * 0.17;
    const crimpY1 = L.bodyH * 0.23;
    const crimpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody - 0.002 * S, crimpY0], [L.rBody + 0.006 * S, crimpY0 + 0.004 * S],
        [L.rBody + 0.006 * S, crimpY1 - 0.004 * S], [L.rBody - 0.002 * S, crimpY1]
    ], 20));
    animGroup.add(makeMesh('canister_waist_band', crimpGeo, matSteel));
    crimpGeo.dispose();

    // Top-Down Smoke Emission Vent Ports (4x around shoulder deck)
    const ventCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rVent * 0.58, -0.012 * S], [L.rVent, -0.012 * S],
        [L.rVent, 0.014 * S], [L.rVent * 0.80, 0.018 * S],
        [L.rVent * 0.58, 0.014 * S]
    ], 12));
    const ventCoreGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rVent * 0.62, -0.008 * S],
        [L.rVent * 0.62, 0.008 * S], [0, 0.008 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i + 0.5) * Math.PI * 0.5;
        const vx = Math.cos(ang) * L.rBody * 0.58;
        const vz = Math.sin(ang) * L.rBody * 0.58;
        const vc = makeMesh(`canister_vent_collar_${i + 1}`, ventCollarGeo, matSteel);
        vc.position.set(vx, L.bodyH, vz);
        animGroup.add(vc);
        const vk = makeMesh(`canister_vent_core_${i + 1}`, ventCoreGeo, matDarkMetal);
        vk.position.set(vx, L.bodyH, vz);
        animGroup.add(vk);
    }
    ventCollarGeo.dispose();
    ventCoreGeo.dispose();

    // Central Threaded Fuse Collar (octagonal nut silhouette)
    const fuseBaseY = L.bodyH - 0.010 * S;
    const fuseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFuse * 1.18, 0], [L.rFuse * 1.18, L.fuseH * 0.34],
        [L.rFuse * 0.94, L.fuseH * 0.40], [L.rFuse * 0.94, L.fuseH * 0.62],
        [0, L.fuseH * 0.62]
    ], 8));
    const fuseCollar = markNamedPart(makeMesh('canister_fuse_collar', fuseCollarGeo, matSteel));
    fuseCollar.position.set(0, fuseBaseY, 0);
    animGroup.add(fuseCollar);
    fuseCollarGeo.dispose();

    // Top Striker Head Housing
    const strikerY = fuseBaseY + L.fuseH * 0.78;
    const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.058 * S, 0.008 * S, 2, 2.4));
    const strikerHead = markNamedPart(makeMesh('canister_striker_head', strikerGeo, matSteel));
    strikerHead.position.set(0.008 * S, strikerY, 0);
    animGroup.add(strikerHead);
    strikerGeo.dispose();

    // Twin Brass Hinge Lugs & Striker Axle
    const lugGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (const [side, sz] of [['l', 0.024 * S], ['r', -0.024 * S]]) {
        const lug = makeMesh(`canister_hinge_lug_${side}`, lugGeo, matBrass);
        lug.position.set(0.042 * S, strikerY + 0.004 * S, sz);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    const hingePinGeo = new THREE.CylinderGeometry(0.006 * S,0.070 * S, 8);
    hingePinGeo.rotateX(Math.PI * 0.5);
    const hingePin = makeMesh('canister_hinge_pin', hingePinGeo, matBrass);
    hingePin.position.set(0.044 * S, strikerY + 0.004 * S, 0);
    animGroup.add(hingePin);
    hingePinGeo.dispose();

    // Energy Core Pivot (Localized Night Status LED + Protective Glass Dome)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, fuseBaseY + L.fuseH * 0.24, L.rFuse * 1.08], {
        role: 'energy_core', order: 'XYZ', axes: ['z']
    }));
    const bezelGeo = makeLatheProfile([
        [0, -0.010 * S], [0.016 * S, -0.010 * S], [0.016 * S, 0.006 * S],
        [0.013 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    bezelGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('canister_led_bezel', bezelGeo, matDarkMetal));
    bezelGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
    const ledMesh = markNamedPart(makeMesh('canister_status_led', ledGeo, matGlow, false));
    ledMesh.position.set(0, 0, 0.007 * S);
    corePivot.add(ledMesh);
    ledGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.0125 * S, 10, 8);
    const lensMesh = makeMesh('canister_led_lens', lensGeo, matGlass, false);
    lensMesh.position.set(0, 0, 0.008 * S);
    corePivot.add(lensMesh);
    lensGeo.dispose();

    // Top Chime Chunky Brass Rivets (4x)
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const rv = makeMesh(`canister_chime_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(Math.cos(a) * (L.rBody + 0.007 * S), L.bodyH - 0.004 * S, Math.sin(a) * (L.rBody + 0.007 * S));
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // Left-Side Pressure Relief Valve Boss (asymmetric secondary hardware)
    const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [0.018 * S, -0.012 * S], [0.018 * S, 0.014 * S],
        [0.013 * S, 0.020 * S], [0, 0.020 * S]
    ], 8));
    valveGeo.rotateZ(Math.PI * 0.5);
    const valve = makeMesh('canister_side_valve', valveGeo, matBrass);
    valve.position.set(-L.rBody, L.bodyH * 0.44, 0);
    animGroup.add(valve);
    valveGeo.dispose();

    const valveCapGeo = makeLatheProfile([
        [0, 0], [0.010 * S, 0], [0.010 * S, 0.010 * S], [0, 0.012 * S]
    ], 8);
    valveCapGeo.rotateZ(Math.PI * 0.5);
    const valveCap = makeMesh('canister_valve_cap', valveCapGeo, matDarkMetal);
    valveCap.position.set(-L.rBody - 0.018 * S, L.bodyH * 0.44, 0);
    animGroup.add(valveCap);
    valveCapGeo.dispose();

    // Front Tactical Stencil Decal (cleanly between lower crimp and upper smoke band)
    const matStencil = makeCanvasDecal('mat_canister_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = 'rgba(20, 24, 28, 0.72)';
        ctx2d.fillRect(10, 14, w - 20, h - 28);
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(14, 18, w - 28, h - 36);
        ctx2d.fillStyle = '#E09F3E';
        for (let x = 22; x < w - 34; x += 28) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 26);
            ctx2d.lineTo(x + 14, 26);
            ctx2d.lineTo(x + 6, 46);
            ctx2d.lineTo(x - 8, 46);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SMOKE', w * 0.5, h * 0.52, w - 44);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText(pal.code, w * 0.5, h * 0.78, w - 48);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.08 });
    mountSurfaceDecal('canister_front_stencil', bodyMesh, matStencil, [L.rBody * 1.12, L.bodyH * 0.26], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto',
        offsetUV: [0, -0.07 * L.bodyH], parent: animGroup
    });

    // Structure Knob 1: Safety Spoon Lever & Pull-Pin Ring
    if (hasPullPin) {
        const spoonPivot = markNamedPart(mountPivotAtLocal('spoon_pivot', animGroup, [0.044 * S, strikerY + 0.004 * S, 0], {
            role: 'safety_lever', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 5] }
        }));
        const spoonOffset = makeOffsetGroup(spoonPivot, 'spoon_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });
        const spoonDropY = -(strikerY - L.bodyH * 0.28);
        const spoonOutX = (L.rBody + 0.022 * S) - 0.044 * S;
        const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.012 * S, 0.012 * S],
            [spoonOutX + 0.012 * S, 0.012 * S],
            [spoonOutX + 0.024 * S, -0.018 * S],
            [spoonOutX + 0.020 * S, spoonDropY],
            [spoonOutX + 0.006 * S, spoonDropY - 0.006 * S],
            [spoonOutX + 0.008 * S, -0.014 * S],
            [-0.004 * S, -0.004 * S]
        ], 0.032 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S }));
        spoonOffset.add(markNamedPart(makeMesh('canister_safety_spoon', spoonGeo, matSteel)));
        spoonGeo.dispose();

        const spoonRibGeo = makeRoundedBox(0.008 * S, Math.abs(spoonDropY) * 0.72, 0.010 * S, 0.002 * S, 1, 2.4);
        const spoonRib = makeMesh('canister_spoon_rib', spoonRibGeo, matDarkMetal);
        spoonRib.position.set(spoonOutX + 0.022 * S, spoonDropY * 0.52, 0);
        spoonOffset.add(spoonRib);
        spoonRibGeo.dispose();

        // Cotter Pin Shaft & Split Tab
        const pinShaftGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.088 * S, 8);
        pinShaftGeo.rotateZ(Math.PI * 0.5);
        const pinShaft = makeMesh('canister_pull_pin_shaft', pinShaftGeo, matBrass);
        pinShaft.position.set(-0.018 * S, strikerY + 0.002 * S, 0.010 * S);
        animGroup.add(pinShaft);
        pinShaftGeo.dispose();

        const pinClipGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.008 * S, 0.002 * S, 1, 2.4);
        const pinClip = makeMesh('canister_pin_clip', pinClipGeo, matBrass);
        pinClip.position.set(0.026 * S, strikerY + 0.002 * S, 0.010 * S);
        animGroup.add(pinClip);
        pinClipGeo.dispose();

        // Chunky Pull-Pin Ring (angled asymmetrically on -X)
        const pullRingGeo = new THREE.TorusGeometry(L.rRing, 0.0065 * S, 8, 20);
        const pullRing = markNamedPart(makeMesh('canister_pull_ring', pullRingGeo, matSteel));
        pullRing.position.set(-0.056 * S - L.rRing * 0.82, strikerY - 0.008 * S, 0.014 * S);
        pullRing.rotation.set(0.22, 0.28, -0.18);
        animGroup.add(pullRing);
        pullRingGeo.dispose();
    }

    // Structure Knob 2: Protective Rubber Bumper Ribs & Rear Tactical Belt Clip
    if (hasProtectiveCage) {
        const ribH = L.bodyH * 0.64;
        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, ribH, 0.022 * S, 0.005 * S, 1, 2.4));
        for (let i = 0; i < 4; i++) {
            const ang = (i + 0.5) * Math.PI * 0.5;
            const rib = makeMesh(`canister_bumper_rib_${i + 1}`, ribGeo, matRubber);
            rib.position.set(Math.cos(ang) * (L.rBody + 0.004 * S), L.bodyH * 0.49, Math.sin(ang) * (L.rBody + 0.004 * S));
            rib.rotation.y = -ang + Math.PI * 0.25;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        // Rear Tactical Belt Clip (-Z back_34 focal detail)
        const clipBracketGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.024 * S, 0.004 * S, 1, 2.4);
        const clipBracket = makeMesh('canister_clip_bracket', clipBracketGeo, matDarkMetal);
        clipBracket.position.set(0, L.bodyH * 0.66, -L.rBody - 0.004 * S);
        animGroup.add(clipBracket);
        clipBracketGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [-0.022 * S, 0], [-0.024 * S, -L.bodyH * 0.42],
            [-0.032 * S, -L.bodyH * 0.46], [-0.022 * S, -L.bodyH * 0.48],
            [-0.012 * S, -L.bodyH * 0.40], [-0.012 * S, -0.014 * S], [0, -0.014 * S]
        ], 0.026 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }));
        const beltClip = markNamedPart(makeMesh('canister_belt_clip', clipGeo, matDarkMetal));
        beltClip.position.set(0, L.bodyH * 0.68, -L.rBody - 0.006 * S);
        animGroup.add(beltClip);
        clipGeo.dispose();

        const cRivGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [ci, cx] of [[1, -0.012 * S], [2, 0.012 * S]]) {
            const cr = makeMesh(`canister_clip_rivet_${ci}`, cRivGeo, matBrass);
            cr.position.set(cx, L.bodyH * 0.66, -L.rBody - 0.015 * S);
            animGroup.add(cr);
        }
        cRivGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vent_fx', animGroup, [0, L.bodyH + 0.018 * S, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_canister_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}