// Asset: tactical_breach_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Tactical breaching sledgehammer with waffle strike ram, modular rear breaching head, and kinetic core.

export const meta = {
    id: 'tactical_breach_hammer',
    name: 'Tactical Breach Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'hammer', 'tactical', 'breach', 'scifi', 'trooper', 'melee', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.74, min: 0.56, max: 0.94, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.04 },
        rearModule: { type: 'select', group: 'structure', default: 'pry_claw', options: ['pry_claw', 'spike_ram', 'compact_butt'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hazard Breacher', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.74, headWidth: 0.34, rearModule: 'pry_claw', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'CQB Entry Mallet', values: { rarity: 'rare', accentColor: '', shaftLength: 0.56, headWidth: 0.26, rearModule: 'compact_butt', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Heavy Siege Ram', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.94, headWidth: 0.44, rearModule: 'pry_claw', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Piercer', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.78, headWidth: 0.34, rearModule: 'spike_ram', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Kinetic Spike Maul', values: { rarity: 'epic', accentColor: '#FF3B6B', shaftLength: 0.68, headWidth: 0.40, rearModule: 'spike_ram', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_breach_shield', 'cyber_breacher_trooper', 'tactical_ammo_crate', 'flashbang_breach_grenade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.56, 0.94, 0.74);
    const headWidth = clamp(options.headWidth, 0.26, 0.44, 0.34);
    const rearModule = pick(options.rearModule, ['pry_claw', 'spike_ram', 'compact_butt'], 'pry_claw');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headWidth, rearModule, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { steel: '#B4C0CC', armor: '#4B5666', frame: '#2E343D', hardware: '#8E99A8', grip: '#252930', strap: '#384C63', glow: '#00E5FF' },
        epic: { steel: '#A8B3C4', armor: '#463C5C', frame: '#242832', hardware: '#C89B4B', grip: '#23262E', strap: '#5C3A6B', glow: '#FF3B6B' },
        legendary: { steel: '#C8D3DE', armor: '#3A414A', frame: '#2B3038', hardware: '#D4A24C', grip: '#262A30', strap: '#B84A2E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const headY = (shaftLength - 0.08) * S;
    const headHVal = 0.145 * S;
    const headXVal = 0.132 * S;
    const yokeDVal = headWidth * 0.48 * S;

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        shaftW: 0.044 * S,
        shaftD: 0.056 * S,
        foregripY: Math.min(0.28 * S, headY * 0.48),
        foregripLen: 0.16 * S,
        headCenterY: headY,
        headH: headHVal,
        headX: headXVal,
        headHalfX: headXVal * 0.5,
        headTopY: headY + headHVal * 0.5,
        yokeD: yokeDVal,
        yokeHalfD: yokeDVal * 0.5,
        ramFrontZ: headWidth * 0.52 * S,
        rearSpanZ: headWidth * 0.54 * S,
        rBolt: 0.011 * S,
        rCore: 0.026 * S
    });

    const matSteel = makeMat('mat_bh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_bh_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_bh_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.48, metalness: 0.32, hdrMetalness: 0.65, microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_bh_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGrip = makeMat('mat_bh_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matStrap = makeMat('mat_bh_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_bh_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlass = makeMat('mat_bh_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bh_steel) matByName.mat_bh_steel.color.set(p.steel);
        if (matByName.mat_bh_armor) matByName.mat_bh_armor.color.set(p.armor);
        if (matByName.mat_bh_frame) matByName.mat_bh_frame.color.set(p.frame);
        if (matByName.mat_bh_hardware) matByName.mat_bh_hardware.color.set(p.hardware);
        if (matByName.mat_bh_strap) matByName.mat_bh_strap.color.set(p.strap);
        if (matByName.mat_bh_core) {
            matByName.mat_bh_core.color.set(g);
            setDayEmissive(matByName.mat_bh_core, g, 0.35);
            setNightEmissive(matByName.mat_bh_core, g, 1.55);
        }
    });

    const shaftColliderNodes = [];
    const headColliderNodes = [];

    // 1. Ergonomic Knurled Grip & Glass-Breaker Pommel (grip centered strictly at [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matHardware, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical', name: 'hammer_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));
    shaftColliderNodes.push(gripRes.group);

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.012 * S],
        [0.032 * S, 0.012 * S],
        [0.036 * S, -0.008 * S],
        [0.028 * S, -0.028 * S],
        [0.016 * S, -0.044 * S],
        [0.006 * S, -0.056 * S],
        [0, -0.058 * S]
    ], 12), 0.14);
    const pommelBreaker = markNamedPart(makeMesh('hammer_pommel_breaker', pommelGeo, matSteel));
    pommelBreaker.position.set(0, gripRes.pommelBottomY + 0.006 * S, 0);
    animGroup.add(pommelBreaker);
    pommelGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const lanyardRing = makeMesh('hammer_lanyard_ring', ringGeo, matHardware);
    lanyardRing.position.set(0, gripRes.pommelBottomY - 0.030 * S, -0.022 * S);
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    ringGeo.dispose();

    const lanyardPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.042 * S, -0.024 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('hammer_wrist_lanyard', [
        [0, 0, 0],
        [0.006 * S, -0.058 * S, -0.012 * S],
        [0.010 * S, -0.118 * S, -0.018 * S]
    ], [0.011 * S, 0.014 * S, 0.009 * S], matStrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: lanyardPivot, profile: 'strap', aspect: 0.32
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // 2. Lower Hand-Stop Bolster, Reinforced Shaft, Side Ribs & Upper Foregrip
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.088 * S, 0.010 * S, { segments: 2, smoothness: 2.5, taper: 1.15 }), 0.14);
    const bolster = markNamedPart(makeMesh('shaft_handstop_bolster', bolsterGeo, matHardware));
    bolster.position.set(0, gripRes.topY + 0.012 * S, 0);
    animGroup.add(bolster);
    bolsterGeo.dispose();

    const shaftStartY = gripRes.topY;
    const shaftEndY = L.headCenterY + 0.024 * S;
    const shaftSpan = shaftEndY - shaftStartY;
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, shaftSpan, L.shaftD, 0.010 * S, 2, 2.45), 0.10);
    const shaftMesh = markNamedPart(makeMesh('hammer_shaft_core', shaftGeo, matFrame));
    shaftMesh.position.set(0, shaftStartY + shaftSpan * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftColliderNodes.push(shaftMesh);
    shaftGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, shaftSpan * 0.84, L.shaftD * 0.44, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`shaft_side_rail_${sx > 0 ? 'l' : 'r'}`, ribGeo, matSteel);
        rib.position.set(sx * (L.shaftW * 0.5 + 0.002 * S), shaftStartY + shaftSpan * 0.48, 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, -L.foregripLen * 0.5],
        [0.032 * S, -L.foregripLen * 0.5],
        [0.038 * S, -L.foregripLen * 0.36],
        [0.035 * S, -L.foregripLen * 0.14],
        [0.039 * S, 0],
        [0.035 * S, L.foregripLen * 0.14],
        [0.038 * S, L.foregripLen * 0.36],
        [0.032 * S, L.foregripLen * 0.5],
        [0, L.foregripLen * 0.5]
    ], 14, [0.92, 1.0, 1.12]);
    const foregrip = markNamedPart(makeMesh('shaft_upper_foregrip', foregripGeo, matGrip));
    foregrip.position.set(0, L.foregripY, 0);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.070 * S, 0.022 * S, 0.084 * S, 0.006 * S, 2, 2.5), 0.14);
    for (const sy of [-1, 1]) {
        const clampRing = makeMesh(`foregrip_clamp_${sy > 0 ? 'top' : 'bot'}`, clampGeo, matHardware);
        clampRing.position.set(0, L.foregripY + sy * (L.foregripLen * 0.5 + 0.006 * S), 0);
        animGroup.add(clampRing);
    }
    clampGeo.dispose();

    // Overstrike Neck Guard Collar
    const neckCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.068 * S, -0.044 * S],
        [0.068 * S, -0.044 * S],
        [0.088 * S, 0.036 * S],
        [-0.088 * S, 0.036 * S]
    ], L.headX * 0.68, 0.009 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const neckCollar = markNamedPart(makeMesh('head_overstrike_collar', neckCollarGeo, matArmor));
    neckCollar.position.set(0, L.headCenterY - L.headH * 0.5 - 0.026 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    // 3. Central Hammer Head Yoke, Top Rail & Side Recessed Armor Bays
    const hy = L.headH * 0.5;
    const hd = L.yokeHalfD;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hd * 0.86, -hy],
        [hd * 0.86, -hy],
        [hd, -hy * 0.62],
        [hd, hy * 0.62],
        [hd * 0.84, hy],
        [-hd * 0.84, hy],
        [-hd, hy * 0.62],
        [-hd, -hy * 0.62]
    ], L.headX, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.15);
    const headYoke = markNamedPart(makeMesh('hammer_head_yoke', yokeGeo, matArmor));
    headYoke.position.set(0, L.headCenterY, 0);
    animGroup.add(headYoke);
    headColliderNodes.push(headYoke);
    yokeGeo.dispose();

    // Top Crown Cap & Shock-Vent Rail Teeth (Top-Down Detail)
    const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headX * 0.82, 0.024 * S, L.yokeD * 0.86, 0.007 * S, 2, 2.5), 0.14);
    const crownCap = markNamedPart(makeMesh('head_crown_cap', crownCapGeo, matFrame));
    crownCap.position.set(0, L.headTopY + 0.006 * S, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headX * 0.54, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.5), 0.14);
    for (const [idx, zOff] of [-L.yokeHalfD * 0.58, L.yokeHalfD * 0.58].entries()) {
        const railTooth = makeMesh(`head_top_rail_lug_${idx}`, toothGeo, matHardware);
        railTooth.position.set(0, L.headTopY + 0.018 * S, zOff);
        animGroup.add(railTooth);
    }
    toothGeo.dispose();

    // Recessed Side Armor Bays + Unobstructed Tactical Serial Plates + 512px Decal
    const bayThickX = 0.020 * S;
    const bayH = L.headH * 0.68;
    const bayD = L.yokeD * 0.72;
    const ledGeo = makeRoundedBox(0.008 * S, 0.014 * S, bayD * 0.56, 0.003 * S, 2, 2.3);
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, bayH * 0.58, bayD * 0.66, 0.003 * S, 2, 2.4), 0.12);

    const decalMat = makeCanvasDecal('mat_bh_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hardware;
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - h * 0.35, h * 0.32);
            ctx2d.lineTo(x - h * 0.35, h * 0.32);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BRCH-04', w * 0.5, h * 0.58, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('KINETIC RAM // 18kN', w * 0.5, h * 0.80, w - 48);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bayThickX, bayH, bayD, 0.016 * S, 0.009 * S, 0.004 * S, {
            upAxis: sx > 0 ? '+x' : '-x'
        }), 0.14);
        const bayMesh = makeMesh(`head_side_bay_${tag}`, bayGeo, matFrame);
        bayMesh.position.set(sx * (L.headHalfX + bayThickX * 0.5 - 0.004 * S), L.headCenterY, 0);
        animGroup.add(bayMesh);
        bayGeo.dispose();

        const plateMesh = makeMesh(`head_serial_plate_${tag}`, plateGeo, matArmor);
        plateMesh.position.set(sx * (L.headHalfX + bayThickX * 0.5 + 0.003 * S), L.headCenterY - bayH * 0.08, 0);
        animGroup.add(plateMesh);

        mountSurfaceDecal(`head_hazard_decal_${tag}`, plateMesh, decalMat, [bayD * 0.60, bayH * 0.50], {
            face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });

        const ledStrip = makeMesh(`head_status_led_${tag}`, ledGeo, matCore, false);
        ledStrip.position.set(sx * (L.headHalfX + bayThickX * 0.5 + 0.001 * S), L.headCenterY + bayH * 0.34, 0);
        animGroup.add(ledStrip);
    }
    ledGeo.dispose();
    plateGeo.dispose();

    // Oversized Structural Corner Bolts (1.8x Vinyl Chunky Hardware)
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bolt = makeMesh(`head_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`, boltGeo, matHardware);
                bolt.position.set(
                    sx * (L.headHalfX + 0.005 * S),
                    L.headCenterY + sy * (L.headH * 0.36),
                    sz * (L.yokeHalfD * 0.72)
                );
                animGroup.add(bolt);
            }
        }
    }
    boltGeo.dispose();

    // 4. Front Breaching Strike Ram (+Z) with Waffle Impact Teeth & Damper Struts
    const ramNeckD = Math.max(0.042 * S, L.ramFrontZ - L.yokeHalfD - 0.036 * S);
    const ramNeckZ = L.yokeHalfD + ramNeckD * 0.5 - 0.010 * S;
    const ramNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headX * 0.78, L.headH * 0.76, ramNeckD + 0.020 * S, 0.010 * S, 2, 2.5), 0.14);
    const ramNeck = markNamedPart(makeMesh('breach_ram_neck', ramNeckGeo, matFrame));
    ramNeck.position.set(0, L.headCenterY, ramNeckZ);
    animGroup.add(ramNeck);
    ramNeckGeo.dispose();

    const faceW = L.headX * 1.12;
    const faceH = L.headH * 1.06;
    const faceThickZ = 0.044 * S;
    const fx = faceW * 0.5;
    const fy = faceH * 0.5;
    const strikeFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-fx * 0.68, -fy],
        [fx * 0.68, -fy],
        [fx, -fy * 0.65],
        [fx, fy * 0.65],
        [fx * 0.68, fy],
        [-fx * 0.68, fy],
        [-fx, fy * 0.65],
        [-fx, -fy * 0.65]
    ], faceThickZ, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
    const strikeFaceZ = L.ramFrontZ - faceThickZ * 0.5;
    const strikeFace = markNamedPart(makeMesh('breach_strike_face', strikeFaceGeo, matSteel));
    strikeFace.position.set(0, L.headCenterY, strikeFaceZ);
    animGroup.add(strikeFace);
    headColliderNodes.push(strikeFace);
    strikeFaceGeo.dispose();

    // 3x3 Chunky Waffle Impact Studs on +Z Strike Face
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.024 * S, 0.004 * S, { segments: 2, smoothness: 2.3, taper: 0.56 }), 0.15);
    studGeo.rotateX(Math.PI * 0.5);
    for (const [ix, ox] of [-0.036 * S, 0, 0.036 * S].entries()) {
        for (const [iy, oy] of [-0.038 * S, 0, 0.038 * S].entries()) {
            const stud = makeMesh(`strike_stud_${ix}_${iy}`, studGeo, matSteel);
            stud.position.set(ox, L.headCenterY + oy, L.ramFrontZ + 0.004 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Twin Polished Damper Rods bridging Strike Face to Central Yoke
    for (const sx of [-1, 1]) {
        const xRod = sx * (L.headHalfX * 0.88);
        makeStrutBetween(
            `ram_damper_rod_${sx > 0 ? 'l' : 'r'}`,
            [xRod, L.headCenterY + L.headH * 0.24, L.yokeHalfD * 0.85],
            [xRod, L.headCenterY + L.headH * 0.24, strikeFaceZ],
            [0.011 * S, 0.011 * S],
            matSteel,
            { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
        );
    }

    // 5. Modular Rear Breaching Head (-Z, driven by `rearModule` structure knob)
    const rearRootZ = -L.yokeHalfD + 0.014 * S;
    if (rearModule === 'pry_claw') {
        const clawSpan = L.rearSpanZ - L.yokeHalfD + 0.026 * S;
        const clawPts = [
            [0.014 * S, L.headH * 0.38],
            [-clawSpan * 0.42, L.headH * 0.34],
            [-clawSpan * 0.82, L.headH * 0.14],
            [-clawSpan, -L.headH * 0.32],
            [-clawSpan * 0.82, -L.headH * 0.42],
            [-clawSpan * 0.46, -L.headH * 0.12],
            [0.014 * S, -L.headH * 0.24]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.036 * S, 0.008 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }), 0.16);
        for (const sx of [-1, 1]) {
            const claw = markNamedPart(makeMesh(`breach_pry_claw_${sx > 0 ? 'l' : 'r'}`, clawGeo, matSteel));
            claw.position.set(sx * (L.headHalfX * 0.56), L.headCenterY, rearRootZ);
            animGroup.add(claw);
            headColliderNodes.push(claw);
        }
        clawGeo.dispose();

        const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headX * 0.84, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.5), 0.14);
        const clawBridge = makeMesh('breach_claw_bridge', bridgeGeo, matFrame);
        clawBridge.position.set(0, L.headCenterY + L.headH * 0.12, rearRootZ - 0.034 * S);
        animGroup.add(clawBridge);
        bridgeGeo.dispose();
    } else if (rearModule === 'spike_ram') {
        const spikeSpan = L.rearSpanZ - L.yokeHalfD + 0.040 * S;
        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.014 * S, L.headH * 0.38],
            [-spikeSpan * 0.36, L.headH * 0.28],
            [-spikeSpan, 0.008 * S],
            [-spikeSpan, -0.014 * S],
            [-spikeSpan * 0.38, -L.headH * 0.30],
            [0.014 * S, -L.headH * 0.36]
        ], L.headX * 0.58, 0.012 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.16);
        const spikeMesh = markNamedPart(makeMesh('breach_armor_spike', spikeGeo, matSteel));
        spikeMesh.position.set(0, L.headCenterY, rearRootZ);
        animGroup.add(spikeMesh);
        headColliderNodes.push(spikeMesh);
        spikeGeo.dispose();

        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headX * 0.88, L.headH * 0.82, 0.038 * S, 0.008 * S, 2, 2.5), 0.14);
        const spikeCollar = makeMesh('breach_spike_collar', flangeGeo, matHardware);
        spikeCollar.position.set(0, L.headCenterY, rearRootZ - 0.022 * S);
        animGroup.add(spikeCollar);
        flangeGeo.dispose();
    } else {
        const buttThickZ = 0.042 * S;
        const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headX * 0.88, L.headH * 0.84, buttThickZ, 0.012 * S, 2, 2.5), 0.14);
        const buttMesh = markNamedPart(makeMesh('breach_compact_butt', buttGeo, matSteel));
        buttMesh.position.set(0, L.headCenterY, rearRootZ - buttThickZ * 0.5);
        animGroup.add(buttMesh);
        headColliderNodes.push(buttMesh);
        buttGeo.dispose();

        const bumperGeo = makeRoundedBox(L.headX * 0.72, L.headH * 0.68, 0.018 * S, 0.006 * S, 2, 2.4);
        const bumper = makeMesh('breach_butt_bumper', bumperGeo, matGrip);
        bumper.position.set(0, L.headCenterY, rearRootZ - buttThickZ - 0.005 * S);
        animGroup.add(bumper);
        bumperGeo.dispose();
    }

    // 6. Armored Kinetic Energy Core under `core_pivot` (<= 10% Emissive Accent Rule)
    const coreY = L.headTopY + 0.032 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.14);
    corePivot.add(makeMesh('hammer_kinetic_core', coreGeo, matCore, false));
    coreGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rCore * 1.38, 12, 8);
    const coreLens = makeMesh('hammer_core_lens', domeGeo, matGlass, false);
    coreLens.position.set(0, coreY, 0);
    animGroup.add(coreLens);
    domeGeo.dispose();

    for (const sx of [-1, 1]) {
        const archPts = [
            [sx * 0.036 * S, L.headTopY + 0.006 * S, -0.044 * S],
            [sx * 0.042 * S, coreY + 0.030 * S, -0.020 * S],
            [sx * 0.042 * S, coreY + 0.030 * S, 0.020 * S],
            [sx * 0.036 * S, L.headTopY + 0.006 * S, 0.044 * S]
        ];
        const cageGeo = makeTaperedTube(archPts, 0.008 * S, 12, 8, { profile: 'round' });
        const cageArch = makeMesh(`core_rollcage_${sx > 0 ? 'l' : 'r'}`, cageGeo, matHardware);
        animGroup.add(cageArch);
        cageGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, coreY + 0.044 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider(shaftColliderNodes, { name: 'col_hammer_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headColliderNodes, { name: 'col_hammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}