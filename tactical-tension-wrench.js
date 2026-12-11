// Asset: tactical_tension_wrench | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi tactical tension wrench with knurled grip, torque gauge module, L-bent TOK blade, and paracord lanyard.
// Rig: handheld_showcase | Pivot: grip-center [0,0,0] | Tip: +Y/+Z

export const meta = {
    id: 'tactical_tension_wrench',
    name: 'Tactical Tension Wrench',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tactical_tool', 'energy_core'],
    sceneTags: ['tool', 'wrench', 'tactical', 'stealth', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'stealth_titanium', options: ['stealth_titanium', 'coyote_tactical', 'cyber_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.03 },
        tipReach: { type: 'number', group: 'proportion', default: 0.11, min: 0.07, max: 0.15, step: 0.02 },
        hasTorqueModule: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth Titanium', values: { finish: 'stealth_titanium', accentColor: '', shaftLength: 0.36, tipReach: 0.11, hasTorqueModule: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Tensioner', values: { finish: 'coyote_tactical', accentColor: '', shaftLength: 0.28, tipReach: 0.07, hasTorqueModule: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Breacher Key', values: { finish: 'stealth_titanium', accentColor: '#FF9E2C', shaftLength: 0.46, tipReach: 0.15, hasTorqueModule: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Ops Night', values: { finish: 'cyber_cobalt', accentColor: '#00E5FF', shaftLength: 0.38, tipReach: 0.11, hasTorqueModule: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long-Reach Field', values: { finish: 'coyote_tactical', accentColor: '#39D353', shaftLength: 0.34, tipReach: 0.15, hasTorqueModule: false, nightMode: false, scale: 1.04 } }
    },
    relatedAssets: ['tactical_pick_set', 'cyber_breach_pad', 'stealth_utility_belt', 'field_recon_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['stealth_titanium', 'coyote_tactical', 'cyber_cobalt'], 'stealth_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.28, 0.46, 0.36);
    const tipReach = clamp(options.tipReach, 0.07, 0.15, 0.11);
    const hasTorqueModule = options.hasTorqueModule !== undefined ? Boolean(options.hasTorqueModule) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, tipReach, hasTorqueModule, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: hasTorqueModule ? 'epic' : 'rare'
    });

    const PALETTES = {
        stealth_titanium: { body: '#4A525E', steel: '#C2CCD6', core: '#262B33', brass: '#D4A24C', grip: '#2D3239', cord: '#C93B4B', glow: '#00E5FF' },
        coyote_tactical: { body: '#8C7456', steel: '#BCC5CE', core: '#2B2824', brass: '#C9973E', grip: '#3A3229', cord: '#4D5E3C', glow: '#FF9E2C' },
        cyber_cobalt: { body: '#2F5588', steel: '#CFD9E5', core: '#1E2532', brass: '#B6C2D2', grip: '#242A36', cord: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.stealth_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.20 * S,
        rGrip: 0.023 * S,
        bolsterThickX: 0.056 * S,
        bolsterW: 0.098 * S,
        shaftLen: shaftLength * S,
        shaftThickX: 0.034 * S,
        shaftW: 0.056 * S,
        knuckleThickX: 0.044 * S,
        bladeThickX: 0.024 * S,
        tipReach: tipReach * S,
        modThickX: 0.058 * S,
        modH: 0.106 * S,
        modW: 0.072 * S,
        rBezel: 0.024 * S,
        rBolt: 0.0085 * S,
        rShackle: 0.020 * S,
        hasTorqueModule
    });

    const matBody = makeMat('mat_wrench_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.84, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_wrench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCore = makeMat('mat_wrench_core', 'metal_hardware', {
        color: pal.core, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78
    });
    const matBrass = makeMat('mat_wrench_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_wrench_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matCord = makeMat('mat_wrench_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLed = makeMat('mat_wrench_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.stealth_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wrench_body) matByName.mat_wrench_body.color.set(p.body);
        if (matByName.mat_wrench_steel) matByName.mat_wrench_steel.color.set(p.steel);
        if (matByName.mat_wrench_brass) matByName.mat_wrench_brass.color.set(p.brass);
        if (matByName.mat_wrench_grip) matByName.mat_wrench_grip.color.set(p.grip);
        if (matByName.mat_wrench_cord) matByName.mat_wrench_cord.color.set(p.cord);
        if (matByName.mat_wrench_led) {
            matByName.mat_wrench_led.color.set(g);
            setDayEmissive(matByName.mat_wrench_led, g, 0.35);
            setNightEmissive(matByName.mat_wrench_led, g, 1.45);
        }
    });

    // 1. Ergonomic knurled tactical grip anchored at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matLed }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'wrench_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Machined locknut collar & chunky index bolster
    const collarGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rGrip * 1.44, -0.014 * S], [L.rGrip * 1.56, -0.005 * S],
        [L.rGrip * 1.56, 0.005 * S], [L.rGrip * 1.44, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const collarRing = markNamedPart(makeMesh('wrench_collar_ring', collarGeo, matBrass));
    collarRing.position.set(0, gripRes.topY + 0.004 * S, 0);
    animGroup.add(collarRing);
    collarGeo.dispose();

    const bolsterY = gripRes.topY + 0.032 * S;
    const hw = L.bolsterW * 0.5;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.84, -0.024 * S], [hw * 0.96, -0.020 * S], [hw, 0.006 * S],
        [hw * 0.72, 0.034 * S], [-hw * 0.72, 0.030 * S], [-hw, 0.004 * S]
    ], L.bolsterThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('wrench_bolster', bolsterGeo, matBody));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // 3. Inner tang core & tapered tactical tension shaft
    const shaftBaseY = bolsterY + 0.020 * S;
    const shaftTopY = bolsterY + L.shaftLen;
    const shaftSpan = shaftTopY - shaftBaseY;

    const tangGeo = makeRoundedBox(L.shaftThickX * 0.72, shaftSpan + 0.028 * S, L.shaftW * 0.64, 0.006 * S, 2, 2.4);
    const tangMesh = markNamedPart(makeMesh('wrench_core_tang', tangGeo, matCore));
    tangMesh.position.set(0, (shaftBaseY + shaftTopY) * 0.5, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const shaftGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.032 * S, 0], [0.034 * S, 0],
        [0.023 * S, shaftSpan * 0.34], [0.021 * S, shaftSpan * 0.70],
        [0.033 * S, shaftSpan], [-0.030 * S, shaftSpan],
        [-0.021 * S, shaftSpan * 0.68], [-0.023 * S, shaftSpan * 0.32]
    ], L.shaftThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.15);
    const shaftMesh = markNamedPart(makeMesh('wrench_main_shaft', shaftGeo, matBody));
    shaftMesh.position.set(0, shaftBaseY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, shaftSpan * 0.76, 0.018 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`wrench_spine_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matSteel);
        rib.position.set(sx * (L.shaftThickX * 0.5 + 0.002 * S), shaftBaseY + shaftSpan * 0.5, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Reinforced 90-degree elbow knuckle, L-bent TOK tension blade & counter-spur
    const elbowY = shaftTopY;
    const knuckleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.036 * S, -0.024 * S], [0.044 * S, -0.024 * S],
        [0.056 * S, 0.004 * S], [0.048 * S, 0.042 * S],
        [-0.022 * S, 0.046 * S], [-0.042 * S, 0.014 * S]
    ], L.knuckleThickX, 0.007 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.15);
    const knuckleMesh = markNamedPart(makeMesh('wrench_elbow_knuckle', knuckleGeo, matBody));
    knuckleMesh.position.set(0, elbowY, 0);
    animGroup.add(knuckleMesh);
    knuckleGeo.dispose();

    const tipEndZ = L.tipReach + 0.044 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.022 * S, 0.034 * S], [tipEndZ - 0.012 * S, 0.030 * S],
        [tipEndZ, 0.018 * S], [tipEndZ, 0.002 * S],
        [tipEndZ - 0.022 * S, 0.002 * S], [tipEndZ - 0.028 * S, 0.010 * S],
        [tipEndZ - 0.042 * S, 0.010 * S], [tipEndZ - 0.048 * S, 0.002 * S],
        [0.022 * S, -0.008 * S]
    ], L.bladeThickX, 0.0045 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.18);
    const bladeMesh = markNamedPart(makeMesh('wrench_tension_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, elbowY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.18, 0.020 * S, 0.020 * S, 0.005 * S, 2, 2.5), 0.14);
    const tipCap = markNamedPart(makeMesh('wrench_tip_carbide_cap', tipCapGeo, matCore));
    tipCap.position.set(0, elbowY + 0.015 * S, tipEndZ - 0.008 * S);
    animGroup.add(tipCap);
    tipCapGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.016 * S, 0.026 * S], [-0.068 * S, 0.018 * S],
        [-0.074 * S, 0.002 * S], [-0.056 * S, -0.008 * S],
        [-0.016 * S, -0.006 * S]
    ], L.bladeThickX * 0.90, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
    const spurMesh = markNamedPart(makeMesh('wrench_counter_spur', spurGeo, matSteel));
    spurMesh.position.set(0, elbowY, 0);
    animGroup.add(spurMesh);
    spurGeo.dispose();

    // 5. Optional Torque Meter Module (Structure Knob)
    if (L.hasTorqueModule) {
        const modY = shaftBaseY + shaftSpan * 0.42;
        const modGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.modThickX, L.modH, L.modW, 0.010 * S, 0.007 * S, 0.004 * S, { upAxis: '+x' }
        ), 0.12);
        const modMesh = markNamedPart(makeMesh('torque_module_housing', modGeo, matCore));
        modMesh.position.set(0, modY, 0);
        animGroup.add(modMesh);
        modGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rBezel, 0], [L.rBezel, 0.012 * S],
            [L.rBezel * 0.84, 0.014 * S], [L.rBezel * 0.78, 0.008 * S], [0, 0.008 * S]
        ], 16);
        const bezelMesh = markNamedPart(makeMesh('torque_gauge_bezel', bezelGeo, matBrass));
        bezelMesh.rotation.z = -Math.PI * 0.5;
        bezelMesh.position.set(L.modThickX * 0.5 - 0.006 * S, modY, 0);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const dialMat = makeCanvasDecal('mat_torque_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#181D24';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.43, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.43, Math.PI * 1.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + w * 0.28, cy - h * 0.18);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('N·m', cx, h * 0.80, w * 0.60);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.12 });
        mountSurfaceDecal('torque_gauge_dial', bezelMesh, dialMat, [L.rBezel * 1.56, L.rBezel * 1.56], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ledBarGeo = makeRoundedBox(0.010 * S, L.modH * 0.56, 0.016 * S, 0.003 * S, 2, 2.3);
        const ledBar = markNamedPart(makeMesh('torque_led_bar', ledBarGeo, matLed, false));
        ledBar.position.set(-(L.modThickX * 0.5 + 0.001 * S), modY, 0);
        animGroup.add(ledBar);
        ledBarGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.modThickX * 1.08, 0.016 * S, L.modW * 1.06, 0.005 * S, 2, 2.4), 0.12);
        for (const sy of [-1, 1]) {
            const bumper = makeMesh(`torque_guard_${sy > 0 ? 'top' : 'bot'}`, bumperGeo, matBody);
            bumper.position.set(0, modY + sy * (L.modH * 0.5 + 0.004 * S), 0);
            animGroup.add(bumper);
        }
        bumperGeo.dispose();
    }

    // 6. Localized Energy/Tritium Core Pivot on Bolster
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bolsterY + 0.004 * S, hw * 0.84], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('wrench_tritium_core', coreGeo, matLed, false));
    coreGeo.dispose();

    // 7. Chunky Domed Fasteners, Asymmetric Pocket Clip & 256px Serial Decal
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.005 * S], [L.rBolt * 0.65, 0.008 * S], [0, 0.008 * S]
    ], 6);
    const boltAnchors = [
        [L.bolsterThickX * 0.5 - 0.002 * S, bolsterY + 0.005 * S, -hw * 0.44, -Math.PI * 0.5, 'bolster_l'],
        [-(L.bolsterThickX * 0.5 - 0.002 * S), bolsterY + 0.005 * S, -hw * 0.44, Math.PI * 0.5, 'bolster_r'],
        [L.knuckleThickX * 0.5 - 0.002 * S, elbowY + 0.014 * S, 0.006 * S, -Math.PI * 0.5, 'knuckle_l'],
        [-(L.knuckleThickX * 0.5 - 0.002 * S), elbowY + 0.014 * S, 0.006 * S, Math.PI * 0.5, 'knuckle_r']
    ];
    for (const [bx, by, bz, rz, tag] of boltAnchors) {
        const bolt = makeMesh(`wrench_bolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(bx, by, bz);
        bolt.rotation.z = rz;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const clipGeo = makeTaperedTube([
        [-L.bolsterThickX * 0.42, bolsterY - 0.006 * S, 0.006 * S],
        [-L.bolsterThickX * 0.72, bolsterY - 0.022 * S, 0.006 * S],
        [-L.rGrip * 1.48, bolsterY - 0.092 * S, 0.004 * S],
        [-L.rGrip * 1.62, bolsterY - 0.148 * S, 0.002 * S]
    ], [0.009 * S, 0.010 * S, 0.0085 * S, 0.007 * S], 14, 8, {
        profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
    });
    const clipMesh = markNamedPart(makeMesh('wrench_pocket_clip', clipGeo, matSteel));
    animGroup.add(clipMesh);
    clipGeo.dispose();

    const serialMat = makeCanvasDecal('mat_wrench_serial', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TW-09', w * 0.5, h * 0.46, w * 0.76);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('SPEC-OPS', w * 0.5, h * 0.74, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('wrench_knuckle_serial', knuckleMesh, serialMat, [0.044 * S, 0.036 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0.006 * S, 0.004 * S], parent: animGroup
    });

    // 8. Pommel Shackle & Skinned Paracord Lanyard
    const shackleGeo = new THREE.TorusGeometry(L.rShackle, 0.0055 * S, 6, 12);
    const shackleMesh = markNamedPart(makeMesh('wrench_pommel_shackle', shackleGeo, matBrass));
    shackleMesh.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('wrench_paracord_lanyard', [
        [0, 0, 0], [0.006 * S, -0.058 * S, -0.008 * S], [0.010 * S, -0.118 * S, -0.012 * S]
    ], [0.009 * S, 0.011 * S, 0.008 * S], matCord, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'round'
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    const beadGeo = makeLatheProfile([
        [0, -0.012 * S], [0.013 * S, -0.012 * S], [0.016 * S, 0], [0.013 * S, 0.012 * S], [0, 0.012 * S]
    ], 6);
    const beadMesh = makeMesh('wrench_lanyard_bead', beadGeo, matBrass);
    beadMesh.position.set(...lanyard.tipLocalPos);
    lanyard.tipBone.add(beadMesh);
    beadGeo.dispose();

    // 9. Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, elbowY + 0.015 * S, tipEndZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wrench_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}