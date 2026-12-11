// Asset: freeze_ray | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Cryo Freeze Ray (Ranged Weapon · Recoil Slide · Rotating Cryo Core · Optional Dorsal Tank & Emitter Prongs)

export const meta = {
    id: 'freeze_ray',
    name: 'Cryo Freeze Ray',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'ranged', 'scifi', 'trooper', 'cryo', 'freeze_ray', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.58, step: 0.04 },
        hasCryoTank: { type: 'boolean', group: 'structure', default: true },
        hasEmitterProngs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sub-Zero Prototype', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.44, hasCryoTank: true, hasEmitterProngs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Frost Carbine', values: { rarity: 'rare', accentColor: '', barrelLength: 0.32, hasCryoTank: false, hasEmitterProngs: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Glacier Heavy Cannon', values: { rarity: 'legendary', accentColor: '', barrelLength: 0.58, hasCryoTank: true, hasEmitterProngs: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Overcharged Cryo', values: { rarity: 'epic', accentColor: '#00E5FF', barrelLength: 0.48, hasCryoTank: true, hasEmitterProngs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Cryo Rifle', values: { rarity: 'epic', accentColor: '#7CE8FF', barrelLength: 0.40, hasCryoTank: true, hasEmitterProngs: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cryo_trooper_hero', 'cryo_ammo_cell', 'frost_nova_vfx', 'arctic_research_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.32, 0.58, 0.44);
    const hasCryoTank = options.hasCryoTank !== undefined ? Boolean(options.hasCryoTank) : true;
    const hasEmitterProngs = options.hasEmitterProngs !== undefined ? Boolean(options.hasEmitterProngs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, barrelLength, hasCryoTank, hasEmitterProngs, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { primary: '#CFDCE8', trim: '#2F6FD6', metal: '#9AA8B8', core: '#343D48', grip: '#2C313A', valve: '#C93B4B', glow: '#38D9FF' },
        epic: { primary: '#C6D4E8', trim: '#5B4FD6', metal: '#B8C4D4', core: '#282E3A', grip: '#262B34', valve: '#E05263', glow: '#66E3FF' },
        legendary: { primary: '#E8F1F8', trim: '#1E7FD9', metal: '#D4A24C', core: '#2E3642', grip: '#2B3038', valve: '#D9434F', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.023 * S,
        gripLen: 0.145 * S,
        recvY: 0.118 * S,
        recvW: 0.118 * S,
        recvH: 0.112 * S,
        recvRearZ: -0.098 * S,
        recvFrontZ: 0.228 * S,
        stockLen: 0.165 * S,
        stockRearZ: -0.242 * S,
        chamberZ0: 0.068 * S,
        chamberZ1: 0.204 * S,
        rChamber: 0.047 * S,
        barrelZ0: 0.230 * S,
        barrelLen: barrelLength * S,
        rBarrel: 0.036 * S,
        rMuzzle: 0.046 * S,
        rBore: 0.023 * S,
        recoilStroke: 0.042 * S,
        tankY: 0.232 * S,
        tankZ: 0.018 * S,
        tankLen: 0.205 * S,
        rTank: 0.043 * S,
        foregripZ: 0.278 * S,
        foregripY: 0.026 * S,
        hasCryoTank,
        hasEmitterProngs
    });

    const matPrimary = makeMat('mat_cryo_primary', 'primary_surface', { color: pal.primary, roughness: 0.36, metalness: 0.18, hdrMetalness: 0.35, weathering: roleProfile.weatheringPreset });
    const matTrim = makeMat('mat_cryo_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.14 });
    const matMetal = makeMat('mat_cryo_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_cryo_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.82 });
    const matGrip = makeMat('mat_cryo_grip', 'secondary_trim', { color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip' });
    const matRubber = makeMat('mat_cryo_rubber', 'secondary_trim', { color: '#242930', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matValve = makeMat('mat_cryo_valve', 'cloth_accent', { color: pal.valve, roughness: 0.46, metalness: 0.12 });
    const matGlass = makeMat('mat_cryo_glass', 'glass_clear', {
        color: '#B8F2FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cryo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cryo_primary) matByName.mat_cryo_primary.color.set(p.primary);
        if (matByName.mat_cryo_trim) matByName.mat_cryo_trim.color.set(p.trim);
        if (matByName.mat_cryo_metal) matByName.mat_cryo_metal.color.set(p.metal);
        if (matByName.mat_cryo_valve) matByName.mat_cryo_valve.color.set(p.valve);
        if (matByName.mat_cryo_glow) {
            matByName.mat_cryo_glow.color.set(g);
            setDayEmissive(matByName.mat_cryo_glow, g, 0.42);
            setNightEmissive(matByName.mat_cryo_glow, g, 1.65);
        }
    });

    const gripGroup = makeGroup('weapon_grip_group');
    gripGroup.rotation.x = 0.22;
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matGlow }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'knurled_tactical'
    });
    gripGroup.add(markNamedPart(gripRes.group));
    animGroup.add(gripGroup);

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.014 * S, 0.068 * S], [0.106 * S, 0.068 * S], [0.098 * S, 0.008 * S],
        [0.022 * S, 0.004 * S], [0.018 * S, 0.020 * S], [0.082 * S, 0.022 * S],
        [0.088 * S, 0.052 * S], [0.014 * S, 0.052 * S]
    ], 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);
    const triggerGuard = markNamedPart(makeMesh('weapon_trigger_guard', guardGeo, matCore));
    animGroup.add(triggerGuard);
    guardGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.044 * S, 0.062 * S], [0.062 * S, 0.062 * S], [0.054 * S, 0.028 * S], [0.040 * S, 0.032 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    animGroup.add(makeMesh('weapon_trigger', triggerGeo, matMetal));
    triggerGeo.dispose();

    const stockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.092 * S, L.stockLen, 0.020 * S, 2, 2.5));
    const stockBody = markNamedPart(makeMesh('weapon_stock_body', stockGeo, matPrimary));
    stockBody.position.set(0, L.recvY - 0.010 * S, L.recvRearZ - L.stockLen * 0.44);
    animGroup.add(stockBody);
    stockGeo.dispose();

    const buttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.094 * S, 0.108 * S, 0.034 * S, 0.012 * S, 2, 2.4));
    const buttPad = makeMesh('weapon_stock_buttpad', buttGeo, matRubber);
    buttPad.position.set(0, L.recvY - 0.014 * S, L.stockRearZ);
    animGroup.add(buttPad);
    buttGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.030 * S, 0.118 * S, 0.012 * S, 2, 2.5));
    const cheekRest = makeMesh('weapon_cheek_rest', cheekGeo, matTrim);
    cheekRest.position.set(0, L.recvY + 0.036 * S, L.recvRearZ - 0.072 * S);
    animGroup.add(cheekRest);
    cheekGeo.dispose();

    const rearLedGeo = makeRoundedBox(0.046 * S, 0.016 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const rearLed = makeMesh('stock_status_led', rearLedGeo, matGlow, false);
    rearLed.position.set(0, L.recvY + 0.018 * S, L.stockRearZ - 0.014 * S);
    animGroup.add(rearLed);
    rearLedGeo.dispose();

    const recvCoreLen = L.recvFrontZ - L.recvRearZ;
    const recvCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.102 * S, recvCoreLen, 0.016 * S, 2, 2.5));
    const recvCore = markNamedPart(makeMesh('receiver_inner_core', recvCoreGeo, matCore));
    recvCore.position.set(0, L.recvY, (L.recvRearZ + L.recvFrontZ) * 0.5);
    animGroup.add(recvCore);
    recvCoreGeo.dispose();

    const shroudLen = L.chamberZ0 - L.recvRearZ + 0.012 * S;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recvW, L.recvH, shroudLen, 0.022 * S, 2, 2.5));
    const recvShroud = markNamedPart(makeMesh('receiver_shroud', shroudGeo, matPrimary));
    recvShroud.position.set(0, L.recvY + 0.006 * S, (L.recvRearZ + L.chamberZ0) * 0.5);
    animGroup.add(recvShroud);
    shroudGeo.dispose();

    const lowerChinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.046 * S, 0.245 * S, 0.014 * S, 2, 2.4));
    const lowerChin = makeMesh('receiver_lower_chin', lowerChinGeo, matTrim);
    lowerChin.position.set(0, L.recvY - 0.044 * S, 0.135 * S);
    animGroup.add(lowerChin);
    lowerChinGeo.dispose();

    for (const sx of [-1, 1]) {
        const ventGeo = makeRecessedPanel(0.022 * S, 0.056 * S, 0.112 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const vent = makeMesh(`receiver_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matCore);
        vent.position.set(sx * (L.recvW * 0.5 + 0.008 * S), L.recvY + 0.004 * S, -0.015 * S);
        animGroup.add(vent);
        ventGeo.dispose();
    }

    const telemetryMat = makeCanvasDecal('mat_cryo_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#182430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.fillText('-196 C', 36, 108, w - 72);
        ctx2d.fillStyle = '#DCE8F2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('CRYO-MK4', 36, 174, w - 72);
        for (let i = 0; i < 6; i++) {
            ctx2d.fillStyle = i < 5 ? glowHex : '#3A4A5A';
            ctx2d.fillRect(36 + i * 70, 204, 54, 28);
        }
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('receiver_telemetry_decal', recvShroud, telemetryMat, [0.096 * S, 0.048 * S], {
        face: '+x', offsetUV: [0, 0.022 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const emblemMat = makeCanvasDecal('mat_cryo_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.34;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.primary;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('receiver_snowflake_decal', recvShroud, emblemMat, [0.056 * S, 0.056 * S], {
        face: '-x', shape: 'circle', offsetUV: [0, 0.020 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const chamberLen = L.chamberZ1 - L.chamberZ0;
    const chamberMidZ = (L.chamberZ0 + L.chamberZ1) * 0.5;
    const chamberGlassGeo = makeLatheProfile([
        [0, 0], [L.rChamber, 0], [L.rChamber, chamberLen], [0, chamberLen]
    ], 18);
    const chamberGlass = markNamedPart(makeMesh('cryo_chamber_glass', chamberGlassGeo, matGlass, false));
    chamberGlass.rotation.x = Math.PI * 0.5;
    chamberGlass.position.set(0, L.recvY + 0.006 * S, L.chamberZ0);
    animGroup.add(chamberGlass);
    chamberGlassGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rx = Math.cos(ang) * (L.rChamber + 0.009 * S);
        const ry = Math.sin(ang) * (L.rChamber + 0.009 * S);
        makeStrutBetween(
            `chamber_cage_bar_${i}`,
            [rx, L.recvY + 0.006 * S + ry, L.chamberZ0 - 0.010 * S],
            [rx, L.recvY + 0.006 * S + ry, L.chamberZ1 + 0.010 * S],
            0.0075 * S, matMetal, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recvY + 0.006 * S, chamberMidZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
    crystalGeo.scale(0.85, 0.85, 1.65);
    corePivot.add(makeMesh('cryo_core_crystal', crystalGeo, matGlow, false));
    crystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.032 * S, 0.005 * S, 8, 16);
    corePivot.add(makeMesh('cryo_core_halo_ring', coreRingGeo, matMetal, false));
    coreRingGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.058 * S, 0.012 * S], [0.054 * S, 0.036 * S], [0.048 * S, 0.044 * S], [0, 0.044 * S]
    ], 18);
    const noseCollar = markNamedPart(makeMesh('receiver_nose_collar', collarGeo, matMetal));
    noseCollar.rotation.x = Math.PI * 0.5;
    noseCollar.position.set(0, L.recvY + 0.006 * S, L.chamberZ1 - 0.004 * S);
    animGroup.add(noseCollar);
    collarGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.140 * S, 0.004 * S, 2, 2.4));
    const topRail = makeMesh('receiver_top_rail', topRailGeo, matCore);
    topRail.position.set(0, L.recvY + 0.068 * S, 0.135 * S);
    animGroup.add(topRail);
    topRailGeo.dispose();

    const recoilSlidePivot = markNamedPart(mountPivotAtLocal('recoil_slide_pivot', animGroup, [0, L.recvY + 0.006 * S, L.barrelZ0], {
        role: 'recoil_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
        slideAxis: [0, 0, 1], limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const bLen = L.barrelLen;
    const barrelGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rBarrel * 1.12, -0.014 * S],
        [L.rBarrel * 1.12, bLen * 0.36],
        [L.rBarrel * 0.88, bLen * 0.40],
        [L.rBarrel * 0.88, bLen * 0.86],
        [L.rMuzzle, bLen * 0.90],
        [L.rMuzzle, bLen - 0.006 * S],
        [L.rMuzzle * 0.86, bLen],
        [L.rBore, bLen],
        [L.rBore, bLen - 0.030 * S],
        [0, bLen - 0.030 * S]
    ], 20);
    const barrelMesh = markNamedPart(makeMesh('cryo_barrel_main', barrelGeo, matCore));
    barrelMesh.rotation.x = Math.PI * 0.5;
    recoilSlidePivot.add(barrelMesh);
    barrelGeo.dispose();

    const jacketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.084 * S, bLen * 0.40, 0.018 * S, 2, 2.5));
    const slideJacket = markNamedPart(makeMesh('barrel_cooling_jacket', jacketGeo, matPrimary));
    slideJacket.position.set(0, 0, bLen * 0.21);
    recoilSlidePivot.add(slideJacket);
    jacketGeo.dispose();

    const boreGlowGeo = makeLatheProfile([
        [0, 0], [L.rBore * 0.84, 0], [L.rBore * 0.84, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const boreGlow = makeMesh('muzzle_bore_emitter', boreGlowGeo, matGlow, false);
    boreGlow.rotation.x = Math.PI * 0.5;
    boreGlow.position.set(0, 0, bLen - 0.028 * S);
    recoilSlidePivot.add(boreGlow);
    boreGlowGeo.dispose();

    const finFracs = [0.50, 0.65, 0.80];
    for (const [idx, frac] of finFracs.entries()) {
        const rFin = (0.056 - idx * 0.004) * S;
        const finGeo = makeLatheProfile([
            [0, 0], [rFin * 0.72, 0], [rFin, 0.007 * S], [rFin, 0.020 * S], [rFin * 0.72, 0.027 * S], [0, 0.027 * S]
        ], 18);
        const fin = makeMesh(`cryo_focus_ring_${idx}`, finGeo, idx === 1 ? matMetal : matTrim);
        fin.rotation.x = Math.PI * 0.5;
        fin.position.set(0, 0, bLen * frac);
        recoilSlidePivot.add(fin);
        finGeo.dispose();

        if (idx < 2) {
            const coilGeo = new THREE.TorusGeometry(L.rBarrel * 0.96, 0.0065 * S, 8, 16);
            const coil = makeMesh(`cryo_glow_coil_${idx}`, coilGeo, matGlow, false);
            coil.position.set(0, 0, bLen * (frac + 0.075));
            recoilSlidePivot.add(coil);
            coilGeo.dispose();
        }
    }

    if (L.hasEmitterProngs) {
        const prongAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];
        const prongStartZ = bLen * 0.44;
        const prongEndZ = bLen - 0.010 * S;
        const prongSpan = prongEndZ - prongStartZ;
        for (const [idx, ang] of prongAngles.entries()) {
            const prongHolder = makeGroup(`emitter_prong_holder_${idx}`);
            prongHolder.rotation.z = ang;
            const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                [0, L.rBarrel * 0.92],
                [prongSpan * 0.25, L.rMuzzle * 1.48],
                [prongSpan, L.rMuzzle * 1.24],
                [prongSpan, L.rMuzzle * 1.06],
                [prongSpan * 0.28, L.rMuzzle * 1.18],
                [0, L.rBarrel * 0.78]
            ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
            const prongMesh = markNamedPart(makeMesh(`cryo_emitter_prong_${idx}`, prongGeo, matMetal));
            prongMesh.position.set(0, 0, prongStartZ);
            prongHolder.add(prongMesh);
            prongGeo.dispose();
            recoilSlidePivot.add(prongHolder);
        }
    }

    const foreGripGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.006 * S], [0.025 * S, 0.032 * S], [0.022 * S, 0.078 * S], [0.028 * S, 0.092 * S], [0, 0.092 * S]
    ], 14);
    const foreGrip = markNamedPart(makeMesh('weapon_foregrip', foreGripGeo, matGrip));
    foreGrip.position.set(0, L.foregripY - 0.044 * S, L.foregripZ);
    foreGrip.rotation.x = -0.14;
    animGroup.add(foreGrip);
    foreGripGeo.dispose();

    const foreCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.064 * S, 0.007 * S, 2, 2.4));
    const foreCollar = makeMesh('weapon_foregrip_mount', foreCollarGeo, matMetal);
    foreCollar.position.set(0, L.recvY - 0.056 * S, L.foregripZ - 0.006 * S);
    animGroup.add(foreCollar);
    foreCollarGeo.dispose();

    if (L.hasCryoTank) {
        for (const [idx, dz] of [-0.052 * S, 0.052 * S].entries()) {
            const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.054 * S, 0.028 * S, 0.008 * S, 2, 2.4));
            const clampMesh = makeMesh(`cryo_tank_clamp_${idx}`, clampGeo, matMetal);
            clampMesh.position.set(0, L.recvY + 0.074 * S, L.tankZ + dz);
            animGroup.add(clampMesh);
            clampGeo.dispose();
        }

        const tankStartZ = L.tankZ - L.tankLen * 0.5;
        const tankGlassGeo = makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank, L.tankLen], [0, L.tankLen]
        ], 18);
        const tankGlass = markNamedPart(makeMesh('cryo_tank_glass', tankGlassGeo, matGlass, false));
        tankGlass.rotation.x = Math.PI * 0.5;
        tankGlass.position.set(0, L.tankY, tankStartZ);
        animGroup.add(tankGlass);
        tankGlassGeo.dispose();

        const liquidGeo = makeLatheProfile([
            [0, 0.012 * S], [L.rTank * 0.76, 0.012 * S], [L.rTank * 0.76, L.tankLen - 0.012 * S], [0, L.tankLen - 0.012 * S]
        ], 16);
        const liquidMesh = markNamedPart(makeMesh('cryo_tank_liquid', liquidGeo, matGlow, false));
        liquidMesh.rotation.x = Math.PI * 0.5;
        liquidMesh.position.set(0, L.tankY, tankStartZ);
        animGroup.add(liquidMesh);
        liquidGeo.dispose();

        const frontCapGeo = makeLatheProfile([
            [0, 0], [L.rTank * 1.08, 0], [L.rTank * 1.08, 0.018 * S], [L.rTank * 0.78, 0.036 * S], [0, 0.040 * S]
        ], 18);
        const frontCap = makeMesh('cryo_tank_cap_front', frontCapGeo, matMetal);
        frontCap.rotation.x = Math.PI * 0.5;
        frontCap.position.set(0, L.tankY, tankStartZ + L.tankLen - 0.004 * S);
        animGroup.add(frontCap);
        frontCapGeo.dispose();

        const rearCapGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.84, 0], [L.rTank * 1.08, 0.014 * S], [L.rTank * 1.08, 0.030 * S], [0, 0.030 * S]
        ], 18);
        const rearCap = markNamedPart(makeMesh('cryo_tank_cap_rear', rearCapGeo, matMetal));
        rearCap.rotation.x = Math.PI * 0.5;
        rearCap.position.set(0, L.tankY, tankStartZ - 0.026 * S);
        animGroup.add(rearCap);
        rearCapGeo.dispose();

        const gaugeMat = makeCanvasDecal('mat_cryo_gauge', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx2d.fillStyle = '#14202C';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.38, Math.PI * 0.75, Math.PI * 2.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF5555';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('PSI', cx - 32, cy + 72, 96);
        }, { width: 256, height: 256, roughness: 0.20, metalness: 0.15, clipCircle: true });
        mountSurfaceDecal('cryo_pressure_gauge', rearCap, gaugeMat, [L.rTank * 1.48, L.rTank * 1.48], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const hoseGeo = makeTaperedTube([
            [-L.rTank * 0.72, L.tankY - 0.010 * S, tankStartZ + 0.024 * S],
            [-0.072 * S, L.tankY - 0.036 * S, tankStartZ - 0.018 * S],
            [-0.068 * S, L.recvY + 0.024 * S, tankStartZ - 0.012 * S],
            [-0.044 * S, L.recvY + 0.016 * S, tankStartZ + 0.026 * S]
        ], 0.011 * S, 16, 10);
        animGroup.add(markNamedPart(makeMesh('cryo_feed_hose', hoseGeo, matRubber)));
        hoseGeo.dispose();

        const valveGroup = makeGroup('cryo_shutoff_valve');
        valveGroup.position.set(L.rTank + 0.016 * S, L.tankY, L.tankZ - 0.042 * S);
        const valveStemGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.024 * S, 8);
        const valveStem = makeMesh('valve_stem', valveStemGeo, matMetal);
        valveStem.rotation.z = Math.PI * 0.5;
        valveStem.position.set(-0.010 * S, 0, 0);
        valveGroup.add(valveStem);
        valveStemGeo.dispose();

        const valveWheelGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 16);
        const valveWheel = makeMesh('valve_wheel_rim', valveWheelGeo, matValve);
        valveWheel.rotation.y = Math.PI * 0.5;
        valveGroup.add(valveWheel);
        valveWheelGeo.dispose();

        const spokeGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.044 * S, 6);
        for (const rAng of [0, Math.PI * 0.5]) {
            const sp = makeMesh(`valve_spoke_${rAng > 0 ? 'b' : 'a'}`, spokeGeo, matValve);
            sp.rotation.x = rAng;
            valveGroup.add(sp);
        }
        spokeGeo.dispose();
        animGroup.add(valveGroup);
    }

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rivetPositions = [
        [L.recvW * 0.50, L.recvY + 0.044 * S, -0.072 * S],
        [-L.recvW * 0.50, L.recvY + 0.044 * S, -0.072 * S],
        [L.recvW * 0.50, L.recvY - 0.032 * S, 0.042 * S],
        [-L.recvW * 0.50, L.recvY - 0.032 * S, 0.042 * S],
        [0.044 * S, L.recvY - 0.012 * S, -0.195 * S],
        [-0.044 * S, L.recvY - 0.012 * S, -0.195 * S]
    ];
    for (const [idx, p] of rivetPositions.entries()) {
        const riv = makeMesh(`weapon_rivet_${idx}`, rivetGeo, matMetal);
        riv.position.set(p[0], p[1], p[2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.foregripY, L.foregripZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', recoilSlidePivot, [0, 0, L.barrelLen + 0.012 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addSocket('optic_rail', animGroup, [0, L.recvY + 0.078 * S, 0.135 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}