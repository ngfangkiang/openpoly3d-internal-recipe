// Asset: mechanical_switch_axe | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mechanical_switch_axe',
    name: 'Mechanical Switch Axe',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'transformable_blade', 'energy_core'],
    sceneTags: ['weapon', 'axe', 'switch_axe', 'mechanical', 'steampunk', 'transforming', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        shaftLength: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.24, step: 0.06 },
        headWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        switchMode: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasPhialCanister: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clockwork Switch Axe', values: { rarity: 'legendary', shaftLength: 1.04, headWidth: 0.44, switchMode: 0.0, hasPhialCanister: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Hatchet', values: { rarity: 'rare', shaftLength: 0.88, headWidth: 0.34, switchMode: 0.0, hasPhialCanister: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Dynamo Halberd', values: { rarity: 'legendary', shaftLength: 1.24, headWidth: 0.56, switchMode: 0.5, hasPhialCanister: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Sword Mode', values: { rarity: 'epic', shaftLength: 1.08, headWidth: 0.46, switchMode: 1.0, hasPhialCanister: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Cleaver', values: { rarity: 'epic', shaftLength: 0.96, headWidth: 0.52, switchMode: 1.0, hasPhialCanister: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steam_gauntlet_shield', 'clockwork_greathammer', 'aether_phial_flask', 'artificer_vinyl_smith'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeCogPoints, makeDiamondBlade, makeLatheProfile,
        makeRecessedPanel, makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const shaftLength = clamp(options.shaftLength, 0.88, 1.24, 1.04);
    const headWidth = clamp(options.headWidth, 0.34, 0.56, 0.44);
    const switchMode = clamp(options.switchMode, 0.0, 1.0, 0.0);
    const hasPhialCanister = options.hasPhialCanister !== undefined ? Boolean(options.hasPhialCanister) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, shaftLength, headWidth, switchMode, hasPhialCanister, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { blade: '#B8C4D0', brass: '#9AA6B4', frame: '#363D47', grip: '#4A3222', accent: '#2F6FD6', glow: '#00E5FF' },
        epic: { blade: '#C2CEDB', brass: '#7E6BA8', frame: '#2B2F3B', grip: '#3B2B38', accent: '#A371F7', glow: '#FF3B6B' },
        legendary: { blade: '#D6E0EA', brass: '#D4A24C', frame: '#323842', grip: '#5A3A22', accent: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;

    const L = strictLayout({
        S,
        shaftLen: shaftLength * S,
        headW: headWidth * S,
        gripLen: 0.25 * S,
        rGrip: 0.025 * S,
        rShaft: 0.024 * S,
        offhandY: 0.27 * S,
        gearboxY: shaftLength * 0.62 * S,
        gearboxW: 0.115 * S,
        gearboxH: 0.23 * S,
        gearboxD: 0.155 * S,
        rGear: 0.068 * S,
        bladeThickX: 0.044 * S,
        yokeThickX: 0.064 * S,
        swordTipLen: 0.34 * S,
        slideStroke: 0.13 * S,
        rPhial: 0.036 * S,
        phialH: 0.19 * S,
        rRivet: 0.011 * S
    });

    const matBlade = makeMat('mat_swaxe_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_swaxe_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFrame = makeMat('mat_swaxe_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matGrip = makeMat('mat_swaxe_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matKnurl = makeMat('mat_swaxe_knurl', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.78, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matCloth = makeMat('mat_swaxe_cloth', 'cloth_accent', {
        color: pal.accent, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_swaxe_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_swaxe_core', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.38,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        if (matByName.mat_swaxe_blade) matByName.mat_swaxe_blade.color.set(p.blade);
        if (matByName.mat_swaxe_brass) matByName.mat_swaxe_brass.color.set(p.brass);
        if (matByName.mat_swaxe_frame) matByName.mat_swaxe_frame.color.set(p.frame);
        if (matByName.mat_swaxe_cloth) matByName.mat_swaxe_cloth.color.set(p.accent);
        if (matByName.mat_swaxe_core) {
            matByName.mat_swaxe_core.color.set(p.glow);
            setDayEmissive(matByName.mat_swaxe_core, p.glow, 0.38);
            setNightEmissive(matByName.mat_swaxe_core, p.glow, 1.50);
        }
    });

    // 1. Primary Grip & Pommel Lanyard
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matBrass, gem: matCore }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
    const pommelRing = makeMesh('swaxe_pommel_ring', ringGeo, matBrass);
    pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
    animGroup.add(pommelRing);
    ringGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const tassel = makeSkinnedTube('swaxe_lanyard', [
        [0, 0, 0], [0.008 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.016 * S]
    ], [0.015 * S, 0.022 * S, 0.008 * S], matCloth, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
    });
    for (const b of tassel.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-30, 30], z: [-30, 30] } });
    }

    // 2. Reinforced Shaft, Foregrip & Guide Rails
    const shaftBotY = gripRes.topY - 0.012 * S;
    const shaftTopY = L.gearboxY - L.gearboxH * 0.36;
    const shaftSpanH = Math.max(0.24 * S, shaftTopY - shaftBotY);
    const shaftMidY = (shaftBotY + shaftTopY) * 0.5;

    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaft * 2.1, shaftSpanH, L.rShaft * 2.5, 0.008 * S, 2, 2.5));
    const shaftMesh = markNamedPart(makeMesh('swaxe_main_shaft', shaftGeo, matFrame));
    shaftMesh.position.set(0, shaftMidY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rShaft * 1.65, -0.022 * S], [L.rShaft * 1.85, -0.010 * S],
        [L.rShaft * 1.85, 0.010 * S], [L.rShaft * 1.65, 0.022 * S], [0, 0.022 * S]
    ], 14);
    for (const [idx, cy] of [shaftBotY + 0.028 * S, shaftTopY - 0.018 * S].entries()) {
        const collar = makeMesh(`swaxe_shaft_collar_${idx}`, collarGeo, matBrass);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    const foregripGeo = makeLatheProfile([
        [0, -0.085 * S], [L.rShaft * 1.38, -0.085 * S], [L.rShaft * 1.52, -0.060 * S],
        [L.rShaft * 1.44, 0], [L.rShaft * 1.52, 0.060 * S], [L.rShaft * 1.38, 0.085 * S], [0, 0.085 * S]
    ], 14);
    const foregrip = markNamedPart(makeMesh('swaxe_foregrip', foregripGeo, matKnurl));
    foregrip.position.set(0, L.offhandY, 0);
    animGroup.add(foregrip);
    foregripGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, shaftSpanH * 0.78, 0.028 * S, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`swaxe_guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass);
        rail.position.set(sx * (L.rShaft * 1.15), shaftMidY + 0.04 * S, 0.018 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // 3. Central Clockwork Switch Housing & Gearbox
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gearboxW, L.gearboxH, L.gearboxD, 0.016 * S, 2, 2.55));
    const housingMesh = markNamedPart(makeMesh('swaxe_gearbox_housing', housingGeo, matFrame));
    housingMesh.position.set(0, L.gearboxY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const sideBayGeo = makeRecessedPanel(0.022 * S, L.gearboxH * 0.68, L.gearboxD * 0.68, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
    const sideBayL = makeMesh('swaxe_housing_bay_l', sideBayGeo, matBrass);
    sideBayL.position.set(L.gearboxW * 0.5 + 0.004 * S, L.gearboxY, 0);
    animGroup.add(sideBayL);
    sideBayGeo.dispose();

    const sideBayGeoR = makeRecessedPanel(0.022 * S, L.gearboxH * 0.68, L.gearboxD * 0.68, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' });
    const sideBayR = makeMesh('swaxe_housing_bay_r', sideBayGeoR, matBrass);
    sideBayR.position.set(-L.gearboxW * 0.5 - 0.004 * S, L.gearboxY, 0);
    animGroup.add(sideBayR);
    sideBayGeoR.dispose();

    // Rotary Clockwork Gears on gear_pivot
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearboxY + 0.02 * S, 0.025 * S], {
        role: 'rotary_gear', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rGear, L.rGear * 0.72, 0.45),
        0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 2 }
    ), 0.14);
    for (const sx of [-1, 1]) {
        const cog = makeMesh(`swaxe_drive_gear_${sx > 0 ? 'l' : 'r'}`, cogGeo, matBrass);
        cog.position.set(sx * (L.gearboxW * 0.5 + 0.018 * S), 0, 0);
        gearPivot.add(cog);
    }
    cogGeo.dispose();

    const axleGeo = makeLatheProfile([
        [0, -L.gearboxW * 0.72], [0.018 * S, -L.gearboxW * 0.72],
        [0.018 * S, L.gearboxW * 0.72], [0, L.gearboxW * 0.72]
    ], 12);
    const gearAxle = makeMesh('swaxe_gear_axle', axleGeo, matBlade);
    gearAxle.rotation.z = -Math.PI * 0.5;
    gearPivot.add(gearAxle);
    axleGeo.dispose();

    // Energy Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.gearboxY - 0.045 * S, 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.14);
    corePivot.add(makeMesh('swaxe_energy_core', coreGeo, matCore, false));
    coreGeo.dispose();

    const cageRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.095 * S, 0.026 * S, 0.004 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`swaxe_core_cage_${sx > 0 ? 'l' : 'r'}`, cageRibGeo, matBrass);
        rib.position.set(sx * 0.038 * S, L.gearboxY - 0.045 * S, 0.062 * S);
        animGroup.add(rib);
    }
    cageRibGeo.dispose();

    // Asymmetric Details: Right-side (-X) Pressure Gauge + Left-side (+X) Brass Valve Wheel & Emblem Decal
    const bezelGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.014 * S], [0.032 * S, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const gaugeBezel = markNamedPart(makeMesh('swaxe_pressure_bezel', bezelGeo, matBrass));
    gaugeBezel.rotation.z = Math.PI * 0.5;
    gaugeBezel.position.set(-L.gearboxW * 0.5 - 0.006 * S, L.gearboxY - 0.042 * S, -0.024 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const gaugeMat = makeCanvasDecal('mat_swaxe_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#323842';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = Math.PI * 0.75 + (i / 7) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#323842';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#323842';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.42);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.10 });
    mountSurfaceDecal('swaxe_pressure_dial', gaugeBezel, gaugeMat, [0.056 * S, 0.056 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const valveStemGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const valveStem = makeMesh('swaxe_valve_stem', valveStemGeo, matBlade);
    valveStem.rotation.z = -Math.PI * 0.5;
    valveStem.position.set(L.gearboxW * 0.5, L.gearboxY - 0.052 * S, -0.028 * S);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const valveRimGeo = new THREE.TorusGeometry(0.030 * S, 0.007 * S, 6, 14);
    const valveRim = markNamedPart(makeMesh('swaxe_valve_wheel', valveRimGeo, matCloth));
    valveRim.rotation.y = Math.PI * 0.5;
    valveRim.position.set(L.gearboxW * 0.5 + 0.028 * S, L.gearboxY - 0.052 * S, -0.028 * S);
    animGroup.add(valveRim);
    valveRimGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_swaxe_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frame;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.glow;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.78, h * 0.52);
        ctx2d.lineTo(w * 0.56, h * 0.52);
        ctx2d.lineTo(w * 0.68, h * 0.86);
        ctx2d.lineTo(w * 0.24, h * 0.46);
        ctx2d.lineTo(w * 0.46, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.90, w * 0.72);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.24 });
    mountSurfaceDecal('swaxe_housing_emblem', housingMesh, emblemMat, [0.062 * S, 0.062 * S], {
        face: '+x', surfaceOffset: 0.015 * S, offsetUV: [-0.036 * S, 0.056 * S], parent: animGroup
    });

    // 4. Articulated Transforming Axe Blade Head (axe_blade_pivot)
    const axePivot = markNamedPart(mountPivotAtLocal('axe_blade_pivot', animGroup, [0, L.gearboxY + 0.04 * S, 0.048 * S], {
        role: 'weapon_transform', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 10] }
    }));
    const axeOffset = makeOffsetGroup(axePivot, 'axe_blade_offset', { rot: [-switchMode * 1.18, 0, 0] });

    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.03 * S, -0.08 * S], [L.headW * 0.36, -0.11 * S], [L.headW * 0.42, 0.02 * S],
        [L.headW * 0.34, 0.16 * S], [-0.02 * S, 0.11 * S]
    ], L.yokeThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('swaxe_blade_yoke', yokeGeo, matFrame));
    axeOffset.add(yokeMesh);
    yokeGeo.dispose();

    const axeBitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.headW * 0.16, -0.15 * S], [L.headW * 0.56, -0.22 * S], [L.headW * 0.76, -0.09 * S],
        [L.headW * 0.80, 0.06 * S], [L.headW * 0.66, 0.23 * S], [L.headW * 0.38, 0.27 * S],
        [L.headW * 0.16, 0.18 * S]
    ], L.bladeThickX, 0.012 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }), 0.16);
    const axeBitMesh = markNamedPart(makeMesh('swaxe_axe_blade', axeBitGeo, matBlade));
    axeOffset.add(axeBitMesh);
    axeBitGeo.dispose();

    const bladeTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.headW * 0.24, -0.07 * S], [L.headW * 0.48, -0.10 * S],
        [L.headW * 0.50, 0.10 * S], [L.headW * 0.24, 0.09 * S]
    ], L.bladeThickX + 0.012 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const bladeTrim = makeMesh('swaxe_blade_fuller_plate', bladeTrimGeo, matBrass);
    axeOffset.add(bladeTrim);
    bladeTrimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [idx, [rz, ry]] of [[L.headW * 0.30, -0.06 * S], [L.headW * 0.32, 0.08 * S]].entries()) {
            const riv = makeMesh(`swaxe_yoke_rivet_${sx > 0 ? 'l' : 'r'}_${idx}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.yokeThickX * 0.50), ry, rz);
            axeOffset.add(riv);
        }
    }
    rivetGeo.dispose();

    // 5. Rear Counterweight Beak & Twin Exhaust Vents (-Z Back-3/4 Polish)
    const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.02 * S, -0.06 * S], [-L.headW * 0.34, -0.09 * S], [-L.headW * 0.44, 0.01 * S],
        [-L.headW * 0.28, 0.11 * S], [0.02 * S, 0.09 * S]
    ], L.gearboxW * 0.74, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }), 0.14);
    const beakMesh = markNamedPart(makeMesh('swaxe_counterweight_beak', beakGeo, matBrass));
    beakMesh.position.set(0, L.gearboxY + 0.035 * S, -L.gearboxD * 0.42);
    animGroup.add(beakMesh);
    beakGeo.dispose();

    const ventGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.022 * S, 0.055 * S], [0.016 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const vent = makeMesh(`swaxe_exhaust_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matFrame);
        vent.position.set(sx * 0.036 * S, L.gearboxY + 0.105 * S, -L.gearboxD * 0.56);
        vent.rotation.x = -0.62;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 6. Prismatic Deployable Sword-Mode Tip (phial_slide_pivot)
    const slideBaseY = L.gearboxY + L.gearboxH * 0.46;
    const slidePivot = markNamedPart(mountPivotAtLocal('phial_slide_pivot', animGroup, [0, slideBaseY, 0], {
        role: 'blade_slide', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.slideStroke] }, defaultOpenRatio: switchMode
    }));
    const slideOffset = makeOffsetGroup(slidePivot, 'phial_slide_offset', { pos: [0, switchMode * L.slideStroke, 0] });

    const slideCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gearboxW * 0.78, 0.072 * S, L.gearboxD * 0.72, 0.012 * S, 2, 2.5));
    const slideCollar = makeMesh('swaxe_sword_collar', slideCollarGeo, matBrass);
    slideCollar.position.set(0, 0.02 * S, 0);
    slideOffset.add(slideCollar);
    slideCollarGeo.dispose();

    const swordTipGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.swordTipLen, 0.118 * S, 0.132 * S, L.bladeThickX, 0.72), 0.16);
    const swordTipMesh = markNamedPart(makeMesh('swaxe_sword_tip_blade', swordTipGeo, matBlade));
    swordTipMesh.position.set(0, 0.045 * S, 0);
    slideOffset.add(swordTipMesh);
    swordTipGeo.dispose();

    const tipCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 0.62, L.swordTipLen * 0.42, 0.024 * S, 0.005 * S, 2, 2.4));
    const tipCore = makeMesh('swaxe_sword_tip_core', tipCoreGeo, matCore, false);
    tipCore.position.set(0, 0.045 * S + L.swordTipLen * 0.30, 0);
    slideOffset.add(tipCore);
    tipCoreGeo.dispose();

    // 7. Optional External Phial Canister & Pressure Conduits (hasPhialCanister)
    if (hasPhialCanister) {
        const phialGroup = markNamedPart(makeGroup('swaxe_phial_assembly'));
        const phialY = L.gearboxY - 0.14 * S;
        const phialZ = -L.gearboxD * 0.62;

        const capGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rPhial * 1.18, -0.016 * S],
            [L.rPhial * 1.24, 0], [L.rPhial * 1.12, 0.016 * S], [0, 0.016 * S]
        ], 14);
        for (const [idx, cy] of [phialY - L.phialH * 0.5, phialY + L.phialH * 0.5].entries()) {
            const cap = makeMesh(`swaxe_phial_cap_${idx}`, capGeo, matBrass);
            cap.position.set(0, cy, phialZ);
            phialGroup.add(cap);
        }
        capGeo.dispose();

        const fluidGeo = makeLatheProfile([
            [0, -L.phialH * 0.42], [L.rPhial * 0.74, -L.phialH * 0.42],
            [L.rPhial * 0.74, L.phialH * 0.42], [0, L.phialH * 0.42]
        ], 14);
        const fluidMesh = makeMesh('swaxe_phial_fluid', fluidGeo, matCore, false);
        fluidMesh.position.set(0, phialY, phialZ);
        phialGroup.add(fluidMesh);
        fluidGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, -L.phialH * 0.48], [L.rPhial, -L.phialH * 0.48],
            [L.rPhial, L.phialH * 0.48], [0, L.phialH * 0.48]
        ], 16);
        const glassMesh = makeMesh('swaxe_phial_glass', glassGeo, matGlass, false);
        glassMesh.position.set(0, phialY, phialZ);
        phialGroup.add(glassMesh);
        glassGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.phialH * 0.92, 0.022 * S, 0.003 * S, 2, 2.4));
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`swaxe_phial_guard_${sx > 0 ? 'l' : 'r'}`, finGeo, matFrame);
            fin.position.set(sx * (L.rPhial * 1.08), phialY, phialZ);
            phialGroup.add(fin);

            const pipeGeo = makeTaperedTube([
                [sx * (L.rPhial * 0.65), phialY + L.phialH * 0.46, phialZ + 0.008 * S],
                [sx * (L.gearboxW * 0.48), phialY + L.phialH * 0.66, -0.025 * S],
                [sx * (L.gearboxW * 0.36), L.gearboxY - 0.01 * S, 0.010 * S]
            ], 0.010 * S, 12, 8);
            phialGroup.add(makeMesh(`swaxe_pressure_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
            pipeGeo.dispose();
        }
        finGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.030 * S, Math.abs(phialZ) + 0.02 * S, 0.006 * S, 2, 2.4));
        const clampBar = makeMesh('swaxe_phial_bracket', clampGeo, matFrame);
        clampBar.position.set(0, phialY - L.phialH * 0.5, phialZ * 0.5);
        phialGroup.add(clampBar);
        clampGeo.dispose();

        animGroup.add(phialGroup);
    }

    // 8. Sockets & Analytical Colliders
    const tipY = slideBaseY + switchMode * L.slideStroke + 0.045 * S + L.swordTipLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([gripRes.group, shaftMesh, foregrip], {
        name: 'col_swaxe_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([housingMesh, axeOffset, slideOffset, beakMesh], {
        name: 'col_swaxe_head', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}