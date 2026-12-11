// Asset: iron_lance | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi medieval iron jousting lance with flared vamplate, fluted shaft, faceted head, and skinned pennant.
export const meta = {
    id: 'iron_lance',
    name: 'Iron Lance',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'jousting_polearm', 'energy_core'],
    sceneTags: ['weapon', 'lance', 'polearm', 'iron', 'knight', 'paladin', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lanceLength: { type: 'number', group: 'proportion', default: 1.28, min: 0.96, max: 1.56, step: 0.08 },
        vamplateRadius: { type: 'number', group: 'proportion', default: 0.17, min: 0.12, max: 0.23, step: 0.02 },
        hasPennant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Jousting Lance', values: { rarity: 'rare', accentColor: '', lanceLength: 1.28, vamplateRadius: 0.17, hasPennant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Footman Short Lance', values: { rarity: 'common', accentColor: '', lanceLength: 0.96, vamplateRadius: 0.12, hasPennant: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Tournament Lance', values: { rarity: 'legendary', accentColor: '', lanceLength: 1.56, vamplateRadius: 0.23, hasPennant: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runeforged Night Lance', values: { rarity: 'rare', accentColor: '#00E5FF', lanceLength: 1.36, vamplateRadius: 0.17, hasPennant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Siege Pike', values: { rarity: 'legendary', accentColor: '#FF9E2C', lanceLength: 1.16, vamplateRadius: 0.22, hasPennant: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['jousting_kite_shield', 'paladin_warhorse', 'knight_greathelm', 'steel_halberd'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeStrutBetween,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lanceLength = clamp(options.lanceLength, 0.96, 1.56, 1.28);
    const vamplateRadius = clamp(options.vamplateRadius, 0.12, 0.23, 0.17);
    const hasPennant = options.hasPennant !== undefined ? Boolean(options.hasPennant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, lanceLength, vamplateRadius, hasPennant, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { iron: '#4B535E', steel: '#A8B4C2', trim: '#76808E', core: '#2E333B', grip: '#5A3A22', cloth: '#8B3A3A', glow: '#FF9E2C' },
        rare: { iron: '#3F4754', steel: '#C0CCD8', trim: '#C89B48', core: '#282E38', grip: '#4E311E', cloth: '#2F6FD6', glow: '#2F81F7' },
        legendary: { iron: '#353C4A', steel: '#DCE4EC', trim: '#D4A24C', core: '#232832', grip: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.025 * S,
        counterLen: 0.18 * S,
        rVamplate: vamplateRadius * S,
        vamplateH: 0.24 * S,
        rShaftBase: 0.056 * S,
        rShaftTip: 0.028 * S,
        shaftLen: lanceLength * 0.68 * S,
        tipLen: lanceLength * 0.32 * S,
        tipWBase: 0.092 * S,
        tipWShoulder: 0.118 * S,
        tipThickX: 0.056 * S,
        hasPennant
    });

    const matIron = makeMat('mat_lance_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_lance_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_lance_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_lance_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGrip = makeMat('mat_lance_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_lance_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_lance_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lance_iron) matByName.mat_lance_iron.color.set(p.iron);
        if (matByName.mat_lance_steel) matByName.mat_lance_steel.color.set(p.steel);
        if (matByName.mat_lance_trim) matByName.mat_lance_trim.color.set(p.trim);
        if (matByName.mat_lance_cloth) matByName.mat_lance_cloth.color.set(p.cloth);
        if (matByName.mat_lance_gem) {
            matByName.mat_lance_gem.color.set(g);
            setDayEmissive(matByName.mat_lance_gem, g, 0.32);
            setNightEmissive(matByName.mat_lance_gem, g, 1.45);
        }
    });

    // 1. Wrapped ergonomic grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matTrim, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Heavy iron counterweight butt below pommel
    const counterTopY = gripRes.pommelBottomY + 0.016 * S;
    const counterBotY = counterTopY - L.counterLen;
    const counterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, counterBotY],
        [0.018 * S, counterBotY + 0.012 * S],
        [0.044 * S, counterBotY + 0.065 * S],
        [0.048 * S, counterBotY + 0.105 * S],
        [0.036 * S, counterTopY - 0.012 * S],
        [0.032 * S, counterTopY],
        [0, counterTopY]
    ], 16), 0.12);
    animGroup.add(markNamedPart(makeMesh('lance_counterweight', counterGeo, matIron)));
    counterGeo.dispose();

    const buttBandGeo = makeLatheProfile([
        [0, counterBotY + 0.052 * S],
        [0.052 * S, counterBotY + 0.058 * S],
        [0.054 * S, counterBotY + 0.088 * S],
        [0.048 * S, counterBotY + 0.096 * S],
        [0, counterBotY + 0.096 * S]
    ], 16);
    animGroup.add(makeMesh('lance_butt_ring', buttBandGeo, matTrim));
    buttBandGeo.dispose();

    // 3. Lower hand-stop collar + oversized flared vamplate bell guard
    const collarBaseY = gripRes.topY - 0.012 * S;
    const collarTopY = gripRes.topY + 0.038 * S;
    const collarGeo = makeLatheProfile([
        [0, collarBaseY],
        [0.036 * S, collarBaseY],
        [0.044 * S, collarBaseY + 0.016 * S],
        [0.054 * S, collarTopY],
        [0, collarTopY]
    ], 16);
    animGroup.add(makeMesh('lance_lower_collar', collarGeo, matCore));
    collarGeo.dispose();

    const vamplateBaseY = gripRes.topY + 0.022 * S;
    const vamplateSkirtY = vamplateBaseY + 0.045 * S;
    const vamplateTopY = vamplateBaseY + L.vamplateH;
    const vamplateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, vamplateBaseY],
        [L.rVamplate * 0.42, vamplateBaseY + 0.008 * S],
        [L.rVamplate * 0.94, vamplateBaseY + 0.028 * S],
        [L.rVamplate, vamplateSkirtY],
        [L.rVamplate * 0.86, vamplateBaseY + L.vamplateH * 0.42],
        [L.rVamplate * 0.56, vamplateBaseY + L.vamplateH * 0.72],
        [L.rShaftBase + 0.012 * S, vamplateTopY],
        [0, vamplateTopY]
    ], 20), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_vamplate_bell', vamplateGeo, matIron)));
    vamplateGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rVamplate, 0.013 * S, 8, 22);
    const rimMesh = makeMesh('lance_vamplate_rim', rimGeo, matTrim);
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, vamplateSkirtY, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // Vamplate reinforcing ribs & domed rivets
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        makeStrutBetween(
            `vamplate_rib_${i}`,
            [c * (L.rVamplate * 0.92), vamplateSkirtY + 0.010 * S, s * (L.rVamplate * 0.92)],
            [c * (L.rShaftBase + 0.008 * S), vamplateTopY - 0.012 * S, s * (L.rShaftBase + 0.008 * S)],
            [0.011 * S, 0.009 * S],
            matSteel,
            { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) * 0.25 + Math.PI * 0.125;
        const riv = makeMesh(`vamplate_rivet_${i}`, rivetGeo, matTrim);
        riv.position.set(
            Math.cos(ang) * (L.rVamplate * 0.89),
            vamplateSkirtY + 0.026 * S,
            Math.sin(ang) * (L.rVamplate * 0.89)
        );
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4. Recessed energy core collar & spinning faceted core ring under core_pivot
    const coreY = vamplateTopY + 0.028 * S;
    const coreChannelGeo = makeLatheProfile([
        [0, vamplateTopY - 0.012 * S],
        [L.rShaftBase + 0.016 * S, vamplateTopY - 0.006 * S],
        [L.rShaftBase * 0.84, vamplateTopY + 0.012 * S],
        [L.rShaftBase * 0.84, coreY + 0.018 * S],
        [L.rShaftBase + 0.014 * S, coreY + 0.036 * S],
        [0, coreY + 0.036 * S]
    ], 16);
    animGroup.add(makeMesh('lance_core_bezel', coreChannelGeo, matCore));
    coreChannelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const gemMesh = makeMesh(`lance_core_gem_${i}`, gemGeo, matGem, false);
        gemMesh.position.set(Math.cos(ang) * (L.rShaftBase * 0.94), 0, Math.sin(ang) * (L.rShaftBase * 0.94));
        gemMesh.rotation.y = -ang;
        corePivot.add(gemMesh);
    }
    gemGeo.dispose();

    // 5. Tapered conical iron lance shaft with fluted steel ribs & reinforcing collar bands
    const shaftBaseY = coreY + 0.024 * S;
    const shaftTopY = shaftBaseY + L.shaftLen;
    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, shaftBaseY - 0.015 * S],
        [L.rShaftBase, shaftBaseY],
        [L.rShaftBase * 0.82, shaftBaseY + L.shaftLen * 0.35],
        [L.rShaftBase * 0.64, shaftBaseY + L.shaftLen * 0.72],
        [L.rShaftTip, shaftTopY],
        [0, shaftTopY]
    ], 16), 0.10);
    animGroup.add(markNamedPart(makeMesh('lance_iron_shaft', shaftGeo, matIron)));
    shaftGeo.dispose();

    // Heraldic boss plates + 256px circular crest decals on +X and -X of lower shaft
    const bossY = shaftBaseY + 0.11 * S;
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShaftBase * 2.18, 0.098 * S, 0.088 * S, 0.010 * S, 2, 2.5));
    const bossMesh = markNamedPart(makeMesh('lance_herald_boss', bossGeo, matCore));
    bossMesh.position.set(0, bossY, 0);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    const crestMat = makeCanvasDecal('mat_lance_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.70, h * 0.50);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.30, h * 0.50);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.26, clipCircle: true });

    mountSurfaceDecal('lance_crest_l', bossMesh, crestMat, [0.068 * S, 0.068 * S], { face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('lance_crest_r', bossMesh, crestMat, [0.068 * S, 0.068 * S], { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 4 Longitudinal steel flute ribs embedded along the conical shaft
    const fluteBotY = shaftBaseY + 0.17 * S;
    const fluteTopY = shaftTopY - 0.05 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        makeStrutBetween(
            `lance_flute_rib_${i}`,
            [c * (L.rShaftBase * 0.88), fluteBotY, s * (L.rShaftBase * 0.88)],
            [c * (L.rShaftTip * 1.02), fluteTopY, s * (L.rShaftTip * 1.02)],
            [0.009 * S, 0.006 * S],
            matSteel,
            { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 3 Reinforcing iron/brass collar bands along the shaft
    const bandFracs = [0.32, 0.60, 0.86];
    for (const [idx, frac] of bandFracs.entries()) {
        const by = shaftBaseY + L.shaftLen * frac;
        const rBand = (L.rShaftBase + (L.rShaftTip - L.rShaftBase) * frac) + 0.011 * S;
        const bandGeo = makeLatheProfile([
            [0, by - 0.018 * S],
            [rBand * 0.92, by - 0.016 * S],
            [rBand, by - 0.006 * S],
            [rBand, by + 0.006 * S],
            [rBand * 0.92, by + 0.016 * S],
            [0, by + 0.016 * S]
        ], 16);
        animGroup.add(makeMesh(`lance_shaft_band_${idx}`, bandGeo, idx === 1 ? matTrim : matCore));
        bandGeo.dispose();
    }

    // 6. Heavy bolster collar, twin parrying lugs & faceted armor-piercing lance head
    const bolsterBaseY = shaftTopY - 0.018 * S;
    const bolsterTopY = shaftTopY + 0.062 * S;
    const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bolsterBaseY],
        [L.rShaftTip + 0.008 * S, bolsterBaseY],
        [0.048 * S, shaftTopY + 0.022 * S],
        [0.046 * S, bolsterTopY - 0.008 * S],
        [0.036 * S, bolsterTopY],
        [0, bolsterTopY]
    ], 16), 0.14);
    animGroup.add(markNamedPart(makeMesh('lance_head_bolster', bolsterGeo, matTrim)));
    bolsterGeo.dispose();

    const lugPts = [
        [0.018 * S, -0.024 * S],
        [0.095 * S, 0.008 * S],
        [0.112 * S, 0.038 * S],
        [0.068 * S, 0.034 * S],
        [0.018 * S, 0.018 * S]
    ];
    for (const sz of [-1, 1]) {
        const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            lugPts.map(([u, v]) => [u * sz, v]),
            0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }
        ), 0.14);
        const lugMesh = makeMesh(`lance_lug_${sz > 0 ? 'f' : 'b'}`, lugGeo, matIron);
        lugMesh.position.set(0, shaftTopY + 0.026 * S, 0);
        animGroup.add(lugMesh);
        lugGeo.dispose();
    }

    const headBaseY = bolsterTopY - 0.016 * S;
    const bladeRes = buildHeroBlade({ blade: matSteel, core: matCore, emissive: matGem }, {
        scale: S,
        length: L.tipLen,
        widthBase: L.tipWBase,
        widthShoulder: L.tipWShoulder,
        thickX: L.tipThickX,
        hasFuller: true,
        hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, headBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 7. Optional Structure: Skinned heraldic lance pennant + pommel tassel
    if (L.hasPennant) {
        const pennantY = shaftTopY - 0.048 * S;
        const pRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pRing = makeMesh('pennant_mount_ring', pRingGeo, matTrim);
        pRing.rotation.y = Math.PI * 0.5;
        pRing.position.set(0, pennantY, -(L.rShaftTip + 0.016 * S));
        animGroup.add(pRing);
        pRingGeo.dispose();

        const pennantPivot = markNamedPart(makeBonePivot('pennant_pivot', animGroup, [0, pennantY, -(L.rShaftTip + 0.024 * S)], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-45, 45] }
        }));
        const pennantRig = makeSkinnedTube('lance_pennant', [
            [0, 0, 0],
            [0.010 * S, -0.095 * S, -0.045 * S],
            [-0.008 * S, -0.210 * S, -0.078 * S],
            [0.006 * S, -0.320 * S, -0.095 * S]
        ], [0.036 * S, 0.046 * S, 0.032 * S, 0.008 * S], matCloth, {
            boneCount: 3, bonePrefix: 'pennant', parent: pennantPivot, profile: 'ribbon', aspect: 0.14
        });
        for (const b of pennantRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const pomRingGeo = new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12);
        const pomRing = makeMesh('lance_pommel_ring', pomRingGeo, matTrim);
        pomRing.position.set(0, counterBotY - 0.010 * S, 0);
        animGroup.add(pomRing);
        pomRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, counterBotY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tasselRig = makeSkinnedTube('lance_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.068 * S, -0.010 * S],
            [0.012 * S, -0.140 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tasselRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 8. Standard handheld weapon sockets & physics collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.115 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, headBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_iron_lance_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}