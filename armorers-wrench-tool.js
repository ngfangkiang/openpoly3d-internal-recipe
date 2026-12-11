// Asset: armorers_wrench_tool | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// 5-Layer Hero Tool: Forged I-Beam Spine, Crescent Spanner Head, Torque Gauge Pod, Knurled Grip & Lanyard

export const meta = {
    id: 'armorers_wrench_tool',
    name: 'Armorer\'s Multi-Wrench Tool',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'tool_maintenance', 'energy_core'],
    sceneTags: ['tool', 'wrench', 'armorer', 'blacksmith', 'tactical', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'parkerized_steel', options: ['parkerized_steel', 'forged_brass', 'tactical_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.34, max: 0.56, step: 0.04 },
        headWidth: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        attachmentStyle: { type: 'select', group: 'structure', default: 'torque_gauge', options: ['torque_gauge', 'crowfoot_lug', 'minimal_field'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Armorer Wrench', values: { finish: 'parkerized_steel', accentColor: '', shaftLength: 0.46, headWidth: 0.24, attachmentStyle: 'torque_gauge', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Pocket Spanner', values: { finish: 'parkerized_steel', accentColor: '', shaftLength: 0.34, headWidth: 0.18, attachmentStyle: 'minimal_field', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Depot Breaker', values: { finish: 'forged_brass', accentColor: '', shaftLength: 0.56, headWidth: 0.30, attachmentStyle: 'torque_gauge', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night-Ops Torque Wrench', values: { finish: 'tactical_titanium', accentColor: '#00E5FF', shaftLength: 0.48, headWidth: 0.24, attachmentStyle: 'torque_gauge', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowfoot Forge Spanner', values: { finish: 'forged_brass', accentColor: '#FF9E2C', shaftLength: 0.42, headWidth: 0.28, attachmentStyle: 'crowfoot_lug', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_armory_workbench', 'heavy_gunsmith_vise', 'steel_ammo_toolbox', 'precision_torque_driver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['parkerized_steel', 'forged_brass', 'tactical_titanium'], 'parkerized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.34, 0.56, 0.46);
    const headWidth = clamp(options.headWidth, 0.18, 0.30, 0.24);
    const attachmentStyle = pick(options.attachmentStyle, ['torque_gauge', 'crowfoot_lug', 'minimal_field'], 'torque_gauge');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, headWidth, attachmentStyle, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        parkerized_steel: { steel: '#525B66', core: '#2E343D', brass: '#D4A24C', grip: '#3A322C', lanyard: '#C93B4B', glow: '#FF9E2C' },
        forged_brass: { steel: '#8B95A3', core: '#38322E', brass: '#D9A441', grip: '#5A3A22', lanyard: '#2F6FD6', glow: '#FFB84D' },
        tactical_titanium: { steel: '#A8B6C4', core: '#262C36', brass: '#7D8B99', grip: '#2B3038', lanyard: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[finish] || PALETTES.parkerized_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        shaftLen: shaftLength * S,
        shaftW: 0.090 * S,
        shaftThickX: 0.044 * S,
        headW: headWidth * S,
        headH: headWidth * 0.88 * S,
        headThickX: 0.056 * S,
        rPin: 0.011 * S,
        rDrive: 0.036 * S,
        rGauge: 0.046 * S,
        rRing: 0.021 * S
    });

    const matSteel = makeMat('mat_wrench_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCore = makeMat('mat_wrench_core', 'metal_hardware', {
        color: pal.core, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBrass = makeMat('mat_wrench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matGrip = makeMat('mat_wrench_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matLanyard = makeMat('mat_wrench_lanyard', 'cloth_accent', {
        color: pal.lanyard, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_wrench_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matLed = makeMat('mat_wrench_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.parkerized_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wrench_steel) matByName.mat_wrench_steel.color.set(p.steel);
        if (matByName.mat_wrench_core) matByName.mat_wrench_core.color.set(p.core);
        if (matByName.mat_wrench_brass) matByName.mat_wrench_brass.color.set(p.brass);
        if (matByName.mat_wrench_grip) matByName.mat_wrench_grip.color.set(p.grip);
        if (matByName.mat_wrench_lanyard) matByName.mat_wrench_lanyard.color.set(p.lanyard);
        if (matByName.mat_wrench_led) {
            matByName.mat_wrench_led.color.set(g);
            setDayEmissive(matByName.mat_wrench_led, g, 0.30);
            setNightEmissive(matByName.mat_wrench_led, g, 1.40);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matCore, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'wrench_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelY = gripRes.pommelBottomY;
    const pommelBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 1.05, 0.046 * S, 0.072 * S, 0.010 * S, 2, 2.5));
    const pommelBoss = markNamedPart(makeMesh('wrench_pommel_drive', pommelBossGeo, matCore));
    pommelBoss.position.set(0, pommelY - 0.012 * S, 0);
    animGroup.add(pommelBoss);
    pommelBossGeo.dispose();

    const hexBitGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
    ], 6);
    const hexBitCap = makeMesh('wrench_pommel_hex_cap', hexBitGeo, matBrass);
    hexBitCap.position.set(0, pommelY - 0.032 * S, 0);
    hexBitCap.rotation.x = Math.PI;
    animGroup.add(hexBitCap);
    hexBitGeo.dispose();

    const bolsterY = gripRes.topY + 0.018 * S;
    const lowerBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 1.38, 0.064 * S, L.shaftW * 1.24, 0.012 * S, 2, 2.5));
    const lowerBolster = markNamedPart(makeMesh('wrench_lower_bolster', lowerBolsterGeo, matBrass));
    lowerBolster.position.set(0, bolsterY, 0);
    animGroup.add(lowerBolster);
    lowerBolsterGeo.dispose();

    const shaftMidY = bolsterY + 0.020 * S + L.shaftLen * 0.5;
    const shaftTopY = bolsterY + 0.020 * S + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX, L.shaftLen + 0.030 * S, L.shaftW, 0.010 * S, 2, 2.55));
    const shaftMesh = markNamedPart(makeMesh('wrench_shaft_body', shaftGeo, matSteel));
    shaftMesh.position.set(0, shaftMidY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const recessW = 0.020 * S;
    const recessH = L.shaftLen * 0.62;
    const recessD = L.shaftW * 0.60;
    const recessX = L.shaftThickX * 0.5 + 0.004 * S;
    const recessLGeo = makeRecessedPanel(recessW, recessH, recessD, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: '+x' });
    const recessL = markNamedPart(makeMesh('wrench_recess_l', recessLGeo, matCore));
    recessL.position.set(recessX, shaftMidY, 0);
    animGroup.add(recessL);
    recessLGeo.dispose();

    const recessRGeo = makeRecessedPanel(recessW, recessH, recessD, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' });
    const recessR = markNamedPart(makeMesh('wrench_recess_r', recessRGeo, matCore));
    recessR.position.set(-recessX, shaftMidY, 0);
    animGroup.add(recessR);
    recessRGeo.dispose();

    const driveY = bolsterY + 0.020 * S + L.shaftLen * 0.34;
    const driveCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 1.46, L.rDrive * 2.15, L.shaftW * 1.18, 0.012 * S, 2, 2.5));
    const driveCollar = markNamedPart(makeMesh('wrench_drive_collar', driveCollarGeo, matCore));
    driveCollar.position.set(0, driveY, 0);
    animGroup.add(driveCollar);
    driveCollarGeo.dispose();

    const driveRimGeo = makeLatheProfile([
        [0, 0], [L.rDrive * 0.92, 0], [L.rDrive * 0.96, 0.010 * S], [L.rDrive * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        const rim = makeMesh(`wrench_drive_rim_${sx > 0 ? 'l' : 'r'}`, driveRimGeo, matBrass);
        rim.position.set(sx * (L.shaftThickX * 0.72), driveY, 0);
        rim.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(rim);
    }
    driveRimGeo.dispose();

    const scaleMat = makeCanvasDecal('mat_wrench_scale_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ARMORER MK-IV', w * 0.5, 48, w - 32);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 3;
        for (let i = 0; i <= 8; i++) {
            const tx = 28 + i * ((w - 56) / 8);
            const th = i % 2 === 0 ? 28 : 16;
            ctx2d.beginPath();
            ctx2d.moveTo(tx, h - 22);
            ctx2d.lineTo(tx, h - 22 - th);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('35-80 FT-LB', w * 0.5, 86, w - 32);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('wrench_scale_decal_l', lowerBolster, scaleMat, [L.shaftW * 0.88, 0.042 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('wrench_scale_decal_r', lowerBolster, scaleMat, [L.shaftW * 0.88, 0.042 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const headBolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.18, 0.068 * S, L.shaftW * 1.28, 0.012 * S, 2, 2.5));
    const headBolster = markNamedPart(makeMesh('wrench_head_bolster', headBolsterGeo, matCore));
    headBolster.position.set(0, shaftTopY, 0);
    animGroup.add(headBolster);
    headBolsterGeo.dispose();

    const hw = L.headW * 0.5;
    const hh = L.headH;
    const headPts = [
        [hw * 0.42, -hh * 0.08],
        [hw * 0.88, hh * 0.20],
        [hw * 1.00, hh * 0.48],
        [hw * 0.84, hh * 0.78],
        [hw * 0.44, hh * 1.00],
        [hw * 0.26, hh * 0.86],
        [hw * 0.40, hh * 0.58],
        [hw * 0.24, hh * 0.34],
        [0, hh * 0.28],
        [-hw * 0.26, hh * 0.36],
        [-hw * 0.42, hh * 0.60],
        [-hw * 0.28, hh * 0.86],
        [-hw * 0.50, hh * 0.96],
        [-hw * 0.92, hh * 0.68],
        [-hw * 0.96, hh * 0.34],
        [-hw * 0.66, hh * 0.22],
        [-hw * 0.42, -hh * 0.08]
    ];
    const headBaseY = shaftTopY + 0.012 * S;
    const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headThickX, 0.010 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.15);
    const headMesh = markNamedPart(makeMesh('wrench_spanner_head', headGeo, matSteel));
    headMesh.position.set(0, headBaseY, 0);
    animGroup.add(headMesh);
    headGeo.dispose();

    const lugPinGeo = makeLatheProfile([
        [0, 0], [L.rPin, 0], [L.rPin, 0.026 * S], [L.rPin * 0.78, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const lugSpecs = [
        { pos: [0, headBaseY + hh * 0.58, hw * 0.38], rotX: -Math.PI * 0.5 },
        { pos: [0, headBaseY + hh * 0.29, 0], rotX: 0 },
        { pos: [0, headBaseY + hh * 0.60, -hw * 0.40], rotX: Math.PI * 0.5 }
    ];
    for (const [idx, spec] of lugSpecs.entries()) {
        const pin = markNamedPart(makeMesh(`wrench_lug_pin_${idx}`, lugPinGeo, matBrass));
        pin.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        pin.rotation.x = spec.rotX;
        animGroup.add(pin);
    }
    lugPinGeo.dispose();

    const castleCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.78, 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.4));
    const castleCap = makeMesh('wrench_castle_tooth_cap', castleCapGeo, matBrass);
    castleCap.position.set(0, headBaseY + hh * 0.48, hw * 0.94);
    animGroup.add(castleCap);
    castleCapGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, hh * 0.34, hw * 0.36, 0.005 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`wrench_jaw_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matCore);
        cheek.position.set(sx * (L.headThickX * 0.48), headBaseY + hh * 0.46, -hw * 0.68);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const rivetPositions = [
        [L.headThickX * 0.58, shaftTopY, L.shaftW * 0.36],
        [-L.headThickX * 0.58, shaftTopY, L.shaftW * 0.36],
        [L.headThickX * 0.58, shaftTopY, -L.shaftW * 0.36],
        [-L.headThickX * 0.58, shaftTopY, -L.shaftW * 0.36],
        [L.headThickX * 0.52, headBaseY + hh * 0.72, hw * 0.62],
        [-L.headThickX * 0.52, headBaseY + hh * 0.72, hw * 0.62]
    ];
    for (const [idx, rp] of rivetPositions.entries()) {
        const riv = makeMesh(`wrench_rivet_${idx}`, rivetGeo, matBrass);
        riv.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    if (attachmentStyle === 'torque_gauge') {
        const gaugeY = bolsterY + 0.020 * S + L.shaftLen * 0.66;
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftThickX * 1.48, L.rGauge * 2.25, L.rGauge * 2.25, 0.014 * S, 2, 2.5));
        const podMesh = markNamedPart(makeMesh('wrench_torque_pod', podGeo, matCore));
        podMesh.position.set(0, gaugeY, 0);
        animGroup.add(podMesh);
        podGeo.dispose();

        const bezelGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 0.96, 0], [L.rGauge, 0.008 * S], [L.rGauge * 0.84, 0.016 * S], [0, 0.016 * S]
        ], 16);
        const bezelMesh = markNamedPart(makeMesh('wrench_torque_bezel', bezelGeo, matBrass));
        bezelMesh.position.set(L.shaftThickX * 0.72, gaugeY, 0);
        bezelMesh.rotation.z = -Math.PI * 0.5;
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const dialMat = makeCanvasDecal('mat_wrench_torque_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#181D24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
            ctx2d.stroke();
            for (let i = 0; i <= 10; i++) {
                const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
                ctx2d.strokeStyle = i >= 8 ? '#FF4D4F' : '#DCE4EC';
                ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
                ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + w * 0.24, cy - w * 0.16);
            ctx2d.stroke();
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('FT-LB', cx, h * 0.78, w * 0.55);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.10 });
        mountSurfaceDecal('wrench_torque_dial', bezelMesh, dialMat, [L.rGauge * 1.48, L.rGauge * 1.48], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.80, L.rGauge * 0.80, 0.006 * S, 16);
        const lensMesh = makeMesh('wrench_torque_lens', lensGeo, matGlass, false);
        lensMesh.position.set(L.shaftThickX * 0.72 + 0.022 * S, gaugeY, 0);
        lensMesh.rotation.z = -Math.PI * 0.5;
        animGroup.add(lensMesh);
        lensGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, gaugeY, L.rGauge * 1.08], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        corePivot.add(makeMesh('wrench_torque_led', ledGeo, matLed, false));
        ledGeo.dispose();
    } else if (attachmentStyle === 'crowfoot_lug') {
        const lugY = bolsterY + 0.020 * S + L.shaftLen * 0.64;
        const crowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.042 * S], [0.068 * S, -0.036 * S], [0.088 * S, -0.012 * S],
            [0.056 * S, -0.008 * S], [0.056 * S, 0.016 * S], [0.088 * S, 0.020 * S],
            [0.068 * S, 0.044 * S], [0, 0.044 * S]
        ], L.shaftThickX * 1.15, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        const crowMesh = markNamedPart(makeMesh('wrench_crowfoot_jaw', crowGeo, matBrass));
        crowMesh.position.set(0, lugY, L.shaftW * 0.32);
        animGroup.add(crowMesh);
        crowGeo.dispose();

        const punchGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.030 * S], [0.010 * S, 0.054 * S], [0, 0.054 * S]
        ], 10);
        const punchMesh = markNamedPart(makeMesh('wrench_pin_punch', punchGeo, matCore));
        punchMesh.position.set(0, lugY, -L.shaftW * 0.42);
        punchMesh.rotation.x = -Math.PI * 0.5;
        animGroup.add(punchMesh);
        punchGeo.dispose();
    }

    if (attachmentStyle !== 'minimal_field') {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.006 * S, 6, 12);
        const bailRing = makeMesh('wrench_lanyard_ring', ringGeo, matBrass);
        bailRing.position.set(0, pommelY - 0.038 * S, 0);
        animGroup.add(bailRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelY - 0.046 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('wrench_wrist_lanyard', [
            [0, 0, 0], [0.010 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.014 * S]
        ], [0.013 * S, 0.018 * S, 0.009 * S], matLanyard, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.35
        });
        for (const b of lanyard.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headBaseY + hh, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_wrench_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}