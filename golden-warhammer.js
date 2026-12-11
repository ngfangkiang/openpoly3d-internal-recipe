// Asset: golden_warhammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi golden paladin warhammer with twin-anvil / crow-beak / sun-crown heads,
// elevated energy core cradle, mid-shaft offhand grip wrap, heraldic cheek medallions, and skinned pommel tassel.

export const meta = {
    id: 'golden_warhammer',
    name: 'Golden Warhammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'warhammer', 'hammer', 'paladin', 'dwarf', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.68, max: 1.08, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.58, step: 0.04 },
        headStyle: { type: 'select', group: 'structure', default: 'twin_anvil', options: ['twin_anvil', 'crow_beak', 'sun_crown'] },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Maul', values: { rarity: 'legendary', shaftLength: 0.88, headWidth: 0.46, headStyle: 'twin_anvil', hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Templar Battlehammer', values: { rarity: 'rare', shaftLength: 0.68, headWidth: 0.36, headStyle: 'twin_anvil', hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Sun Crusher', values: { rarity: 'legendary', shaftLength: 1.08, headWidth: 0.58, headStyle: 'sun_crown', hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aether Forge Maul', values: { rarity: 'epic', shaftLength: 0.92, headWidth: 0.46, headStyle: 'sun_crown', hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironclad Crow-Beak', values: { rarity: 'epic', shaftLength: 0.84, headWidth: 0.50, headStyle: 'crow_beak', hasPommelTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_paladin', 'aegis_kite_shield', 'dwarf_forge_anvil', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeDiamondBlade, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const shaftLength = clamp(options.shaftLength, 0.68, 1.08, 0.88);
    const headWidth = clamp(options.headWidth, 0.36, 0.58, 0.46);
    const headStyle = pick(options.headStyle, ['twin_anvil', 'crow_beak', 'sun_crown'], 'twin_anvil');
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, shaftLength, headWidth, headStyle, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C8A85A', steel: '#C2CEDB', iron: '#3A414D', wood: '#7C5332', leather: '#4D3322', tassel: '#2F6FD6', glow: '#00E5FF' },
        epic: { gold: '#D6A84E', steel: '#B9C3D8', iron: '#2B2F3D', wood: '#5E3D2E', leather: '#3D273B', tassel: '#7E4FD4', glow: '#C06CFF' },
        legendary: { gold: '#E2B149', steel: '#DCE4EC', iron: '#313640', wood: '#875833', leather: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;

    const L = strictLayout({
        S,
        gripLen: 0.27 * S,
        rGrip: 0.028 * S,
        shaftLen: shaftLength * S,
        rShaft: 0.026 * S,
        offhandY: (0.14 + shaftLength * 0.34) * S,
        headCenterY: (0.135 + shaftLength * 0.78) * S,
        headW: headWidth * S,
        headH: 0.215 * S,
        headThickX: 0.168 * S,
        coreZ: 0.168 * S,
        anvilFaceX: 0.188 * S,
        anvilFaceY: 0.236 * S,
        anvilDepthZ: 0.068 * S,
        rMedallion: 0.056 * S,
        rRivet: 0.012 * S,
        rGem: 0.044 * S,
        finialH: (headStyle === 'sun_crown' ? 0.22 : 0.16) * S
    });

    const matGold = makeMat('mat_wh_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_wh_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_wh_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matWood = makeMat('mat_wh_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matLeather = makeMat('mat_wh_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_wh_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_wh_gem', 'emissive_core', {
        color: pal.glow, roughness: 0.10, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        if (matByName.mat_wh_gold) matByName.mat_wh_gold.color.set(p.gold);
        if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
        if (matByName.mat_wh_iron) matByName.mat_wh_iron.color.set(p.iron);
        if (matByName.mat_wh_wood) matByName.mat_wh_wood.color.set(p.wood);
        if (matByName.mat_wh_leather) matByName.mat_wh_leather.color.set(p.leather);
        if (matByName.mat_wh_tassel) matByName.mat_wh_tassel.color.set(p.tassel);
        if (matByName.mat_wh_gem) {
            matByName.mat_wh_gem.color.set(p.glow);
            setDayEmissive(matByName.mat_wh_gem, p.glow, 0.35);
            setNightEmissive(matByName.mat_wh_gem, p.glow, 1.45);
        }
    });

    // 1. Sculpted Lower Grip & Heavy Pommel (centered at y = 0 for grip-center pivot)
    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'warhammer_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036 * S], [0.022 * S, -0.034 * S], [0.044 * S, -0.018 * S],
        [0.048 * S, 0.0], [0.038 * S, 0.018 * S], [0.030 * S, 0.028 * S], [0, 0.030 * S]
    ], 8), 0.14);
    const pommelCrown = markNamedPart(makeMesh('warhammer_pommel_weight', pommelCrownGeo, matIron));
    pommelCrown.position.set(0, gripRes.pommelBottomY + 0.020 * S, 0);
    animGroup.add(pommelCrown);
    pommelCrownGeo.dispose();

    // 2. Sculpted Wood Haft, Mid-Shaft Offhand Grip & Retaining Collars
    const shaftBotY = gripRes.topY - 0.022 * S;
    const shaftTopY = L.headCenterY + L.headH * 0.48;
    const shaftGeo = makeLatheProfile([
        [0, shaftBotY],
        [L.rShaft * 0.96, shaftBotY],
        [L.rShaft * 1.04, shaftBotY + 0.04 * S],
        [L.rShaft * 0.94, L.offhandY - 0.09 * S],
        [L.rShaft * 1.08, L.offhandY],
        [L.rShaft * 0.96, L.offhandY + 0.09 * S],
        [L.rShaft * 1.18, L.headCenterY - L.headH * 0.56],
        [L.rShaft * 1.26, shaftTopY],
        [0, shaftTopY]
    ], 10);
    const shaftMesh = markNamedPart(makeMesh('warhammer_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const offhandWrapGeo = wrapRibbonOnSurface(L.rShaft * 1.09, L.offhandY - 0.072 * S, L.offhandY + 0.072 * S, {
        turns: 4.5, samples: 44, width: 0.018 * S, thickness: 0.0055 * S, embed: 0.002 * S, profile: 'strap'
    });
    const offhandWrap = markNamedPart(makeMesh('warhammer_offhand_wrap', offhandWrapGeo, matLeather));
    animGroup.add(offhandWrap);
    offhandWrapGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rShaft * 1.24, -0.015 * S], [L.rShaft * 1.42, -0.006 * S],
        [L.rShaft * 1.42, 0.006 * S], [L.rShaft * 1.24, 0.015 * S], [0, 0.015 * S]
    ], 10), 0.14);
    for (const [idx, yPos] of [L.offhandY - 0.084 * S, L.offhandY + 0.084 * S].entries()) {
        const band = makeMesh(`shaft_collar_${idx}`, bandGeo, matGold);
        band.position.set(0, yPos, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Steel langets reinforcing upper shaft into head
    const langetLen = (L.headCenterY - L.headH * 0.42) - (L.offhandY + 0.07 * S);
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, langetLen, 0.028 * S, 0.005 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`shaft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matIron);
        langet.position.set(sx * (L.rShaft * 0.98), L.offhandY + 0.07 * S + langetLen * 0.5, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    // 3. Flared Golden Throat Guard Collar under Hammer Head
    const collarY = L.headCenterY - L.headH * 0.54;
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.095 * S, 0.044 * S], [-0.056 * S, -0.028 * S], [0, -0.046 * S],
        [0.056 * S, -0.028 * S], [0.095 * S, 0.044 * S], [0.064 * S, 0.058 * S],
        [-0.064 * S, 0.058 * S]
    ], L.headThickX * 0.72, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const collarMesh = markNamedPart(makeMesh('warhammer_throat_collar', collarGeo, matGold));
    collarMesh.position.set(0, collarY, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // Asymmetric oath-seal ring + charm on +X throat side (hero asymmetry)
    const oathRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
    const oathRing = makeMesh('warhammer_oath_ring', oathRingGeo, matGold);
    oathRing.position.set(L.headThickX * 0.36 + 0.008 * S, collarY - 0.012 * S, 0.032 * S);
    oathRing.rotation.y = Math.PI * 0.35;
    animGroup.add(oathRing);
    oathRingGeo.dispose();

    const oathCharmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.028 * S, 0.004 * S, 2, 2.4));
    const oathCharm = makeMesh('warhammer_oath_seal', oathCharmGeo, matTassel);
    oathCharm.position.set(L.headThickX * 0.36 + 0.014 * S, collarY - 0.044 * S, 0.032 * S);
    oathCharm.rotation.z = 0.12;
    animGroup.add(oathCharm);
    oathCharmGeo.dispose();

    // 4. Massive Chunky Hammer Head Assembly (Core + Cheeks + Twin Anvils or Crow-Beak)
    const headGroup = markNamedPart(new THREE.Group());
    headGroup.name = 'warhammer_head_assembly';
    headGroup.position.set(0, L.headCenterY, 0);
    animGroup.add(headGroup);

    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX, L.headH, L.coreZ, 0.020 * S, 2, 2.45));
    const coreMesh = markNamedPart(makeMesh('warhammer_head_core', coreGeo, matIron));
    headGroup.add(coreMesh);
    coreGeo.dispose();

    // Recessed golden cheek frames + raised circular heraldic medallions on +X and -X
    const cheekFrameD = 0.026 * S;
    const cheekH = L.headH * 0.76;
    const cheekZ = L.coreZ * 0.80;
    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion * 1.06, 0.010 * S],
        [L.rMedallion * 0.96, 0.018 * S], [0, 0.018 * S]
    ], 16), 0.14);

    const heraldDecalMat = makeCanvasDecal('mat_wh_herald_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.glow;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.rotate(a);
            ctx2d.beginPath();
            ctx2d.moveTo(0, -w * 0.36);
            ctx2d.lineTo(w * 0.055, -w * 0.16);
            ctx2d.lineTo(-w * 0.055, -w * 0.16);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.restore();
        }
        ctx2d.fillStyle = pal.gold;
        ctx2d.fillRect(cx - w * 0.16, cy - h * 0.12, w * 0.32, h * 0.13);
        ctx2d.fillRect(cx - w * 0.04, cy - h * 0.04, w * 0.08, h * 0.28);
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.36, clipCircle: true });

    for (const sx of [-1, 1]) {
        const faceTag = sx > 0 ? '+x' : '-x';
        const sideTag = sx > 0 ? 'l' : 'r';
        const cheekGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            cheekFrameD, cheekH, cheekZ, 0.020 * S, 0.010 * S, 0.006 * S, { upAxis: faceTag }
        ), 0.14);
        const cheekMesh = makeMesh(`head_cheek_frame_${sideTag}`, cheekGeo, matGold);
        cheekMesh.position.set(sx * (L.headThickX * 0.5 + 0.004 * S), 0, 0);
        headGroup.add(cheekMesh);
        cheekGeo.dispose();

        const med = makeMesh(`head_medallion_${sideTag}`, medallionGeo, matGold);
        med.position.set(sx * (L.headThickX * 0.5 + 0.008 * S), 0, 0);
        med.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        headGroup.add(med);

        mountSurfaceDecal(`head_herald_decal_${sideTag}`, med, heraldDecalMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: faceTag, shape: 'circle', surfaceOffset: 0.0045 * S, parent: headGroup
        });
    }
    medallionGeo.dispose();

    // Helper-free inline builder for striking anvil faces along +Z (and -Z when not crow_beak)
    const halfHeadW = L.headW * 0.5;
    const neckStartZ = L.coreZ * 0.42;
    const anvilCenterZ = halfHeadW - L.anvilDepthZ * 0.5;
    const neckLenZ = Math.max(0.04 * S, (anvilCenterZ - L.anvilDepthZ * 0.42) - neckStartZ);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const impactStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.14);

    const anvilSides = headStyle === 'crow_beak' ? [1] : [1, -1];
    for (const sz of anvilSides) {
        const zTag = sz > 0 ? 'f' : 'b';
        const zFace = sz > 0 ? '+z' : '-z';

        const neckPts = [
            [sz * neckStartZ, -L.headH * 0.36],
            [sz * (neckStartZ + neckLenZ + 0.014 * S), -L.anvilFaceY * 0.42],
            [sz * (neckStartZ + neckLenZ + 0.014 * S), L.anvilFaceY * 0.42],
            [sz * neckStartZ, L.headH * 0.36]
        ];
        const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            sz > 0 ? neckPts : neckPts.slice().reverse(),
            L.headThickX * 0.84, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
        ), 0.14);
        const neckMesh = makeMesh(`hammer_neck_${zTag}`, neckGeo, matGold);
        headGroup.add(neckMesh);
        neckGeo.dispose();

        const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.anvilFaceX, L.anvilFaceY, L.anvilDepthZ, 0.022 * S, 2, 2.35
        ), 0.15);
        const anvilMesh = markNamedPart(makeMesh(`hammer_anvil_${zTag}`, anvilGeo, matGold));
        anvilMesh.position.set(0, 0, sz * anvilCenterZ);
        headGroup.add(anvilMesh);
        anvilGeo.dispose();

        const plateD = 0.022 * S;
        const plateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.anvilFaceX * 0.78, L.anvilFaceY * 0.78, plateD, 0.018 * S, 0.008 * S, 0.005 * S, { upAxis: zFace }
        ), 0.15);
        const plateMesh = makeMesh(`hammer_impact_plate_${zTag}`, plateGeo, matSteel);
        plateMesh.position.set(0, 0, sz * (halfHeadW + 0.004 * S));
        headGroup.add(plateMesh);
        plateGeo.dispose();

        const stud = makeMesh(`hammer_impact_boss_${zTag}`, impactStudGeo, matGold);
        stud.position.set(0, 0, sz * (halfHeadW + 0.008 * S));
        stud.scale.set(1.0, 1.0, 0.65);
        headGroup.add(stud);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const riv = makeMesh(`anvil_rivet_${zTag}_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
                riv.position.set(sx * (L.anvilFaceX * 0.46), sy * (L.anvilFaceY * 0.34), sz * anvilCenterZ);
                headGroup.add(riv);
            }
        }
    }

    // Rear Crow-Beak Spike when headStyle === 'crow_beak'
    if (headStyle === 'crow_beak') {
        const beakBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.headThickX * 0.86, L.headH * 0.76, 0.056 * S, 0.014 * S, 2, 2.4
        ), 0.14);
        const beakBrace = makeMesh('hammer_beak_brace', beakBraceGeo, matGold);
        beakBrace.position.set(0, 0, -(L.coreZ * 0.48 + 0.018 * S));
        headGroup.add(beakBrace);
        beakBraceGeo.dispose();

        const beakTipZ = -(halfHeadW + 0.055 * S);
        const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-L.coreZ * 0.42, 0.068 * S],
            [-(halfHeadW * 0.72), 0.052 * S],
            [beakTipZ, -0.058 * S],
            [-(halfHeadW * 0.68), -0.024 * S],
            [-L.coreZ * 0.42, -0.066 * S]
        ], L.headThickX * 0.46, 0.014 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.16);
        const beakMesh = markNamedPart(makeMesh('hammer_crow_beak', beakGeo, matSteel));
        headGroup.add(beakMesh);
        beakGeo.dispose();

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`beak_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
            bolt.position.set(sx * (L.headThickX * 0.44), 0, -(L.coreZ * 0.48 + 0.018 * S));
            headGroup.add(bolt);
        }
    }
    impactStudGeo.dispose();

    // 5. Top Crown Plinth, Energy Core Cradle (`core_pivot`), Finial & Sun-Crown Wings
    const plinthY = L.headH * 0.5 + 0.016 * S;
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.headThickX * 0.82, 0.044 * S, L.coreZ * 0.92, 0.012 * S, 2, 2.4
    ), 0.14);
    const plinthMesh = markNamedPart(makeMesh('warhammer_crown_plinth', plinthGeo, matGold));
    plinthMesh.position.set(0, plinthY, 0);
    headGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Twin cradle arches framing the spinning energy core gem
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, 0], [0.018 * S, 0], [0.032 * S, 0.058 * S],
        [0.014 * S, 0.106 * S], [-0.014 * S, 0.106 * S], [-0.004 * S, 0.054 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.14);
    for (const sz of [-1, 1]) {
        const arch = makeMesh(`core_cradle_arch_${sz > 0 ? 'f' : 'b'}`, archGeo, matGold);
        arch.position.set(0, plinthY + 0.012 * S, sz * 0.054 * S);
        if (sz < 0) arch.rotation.y = Math.PI;
        headGroup.add(arch);
    }
    archGeo.dispose();

    const coreWorldY = L.headCenterY + plinthY + 0.068 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreWorldY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.2 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.12);
    corePivot.add(makeMesh('warhammer_core_gem', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const finialBaseY = plinthY + 0.105 * S;
    const finialCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.072 * S, 0.034 * S, 0.098 * S, 0.009 * S, 2, 2.4
    ), 0.14);
    const finialCap = makeMesh('warhammer_finial_collar', finialCapGeo, matIron);
    finialCap.position.set(0, finialBaseY, 0);
    headGroup.add(finialCap);
    finialCapGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeDiamondBlade(
        L.finialH, 0.068 * S, 0.082 * S, 0.044 * S, 0.62
    ), 0.16);
    const finialMesh = markNamedPart(makeMesh('warhammer_top_finial', finialGeo, matSteel));
    finialMesh.position.set(0, finialBaseY + 0.010 * S, 0);
    headGroup.add(finialMesh);
    finialGeo.dispose();

    if (headStyle === 'sun_crown') {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.020 * S, 0.004 * S], [0.145 * S, 0.038 * S], [0.185 * S, 0.108 * S],
            [0.096 * S, 0.092 * S], [0.022 * S, 0.048 * S]
        ], 0.032 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.15);
        const sunStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.12);
        for (const sz of [-1, 1]) {
            const wing = markNamedPart(makeMesh(`sun_crown_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGold));
            wing.position.set(0, plinthY + 0.006 * S, 0);
            if (sz < 0) wing.rotation.y = Math.PI;
            headGroup.add(wing);

            const sunStud = makeMesh(`sun_crown_gem_${sz > 0 ? 'f' : 'b'}`, sunStudGeo, matGem, false);
            sunStud.position.set(0, plinthY + 0.066 * S, sz * 0.122 * S);
            headGroup.add(sunStud);
        }
        wingGeo.dispose();
        sunStudGeo.dispose();
    }
    rivetGeo.dispose();

    // 6. Optional Skinned Pommel Tassel (<= 0.16 m)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
        const pommelRing = makeMesh('warhammer_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.014 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.022 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('warhammer_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.138 * S, -0.016 * S]
        ], [0.016 * S, 0.026 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    const tipWorldY = L.headCenterY + finialBaseY + 0.010 * S + L.finialH;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipWorldY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([shaftMesh, gripRes.group], { name: 'col_warhammer_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(headGroup, { name: 'col_warhammer_head', type: 'box', parentNode: animGroup, layer: 'equipment' });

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