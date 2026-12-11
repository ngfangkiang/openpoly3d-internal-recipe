// Asset: crystal_kite_shield | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon (aegis_shield) | Rig: handheld_showcase | Pivot: grip-center (+Z face)

export const meta = {
    id: 'crystal_kite_shield',
    name: 'Crystal Kite Shield',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.56, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'block_deflect', 'energy_core'],
    sceneTags: ['shield', 'kite_shield', 'crystal', 'paladin', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shieldWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.76, step: 0.04 },
        shieldHeight: { type: 'number', group: 'proportion', default: 0.96, min: 0.78, max: 1.14, step: 0.06 },
        hasCrystalSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aegis Prism Shield', values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.62, shieldHeight: 0.96, hasCrystalSpines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Crystal Buckler', values: { rarity: 'rare', accentColor: '', shieldWidth: 0.50, shieldHeight: 0.78, hasCrystalSpines: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Tower Kite', values: { rarity: 'legendary', accentColor: '', shieldWidth: 0.76, shieldHeight: 1.14, hasCrystalSpines: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Night Ward', values: { rarity: 'epic', accentColor: '#00E5FF', shieldWidth: 0.64, shieldHeight: 1.00, hasCrystalSpines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Broad Sentinel Guard', values: { rarity: 'epic', accentColor: '#FF3B6B', shieldWidth: 0.70, shieldHeight: 0.86, hasCrystalSpines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'crystal_paladin_lance', 'aegis_crystal_pauldrons', 'crystal_arcane_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shieldWidth = clamp(options.shieldWidth, 0.50, 0.76, 0.62);
    const shieldHeight = clamp(options.shieldHeight, 0.78, 1.14, 0.96);
    const hasCrystalSpines = options.hasCrystalSpines !== undefined ? Boolean(options.hasCrystalSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shieldWidth, shieldHeight, hasCrystalSpines, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#4FA8E8', crystalDeep: '#256BB8', trim: '#B8C4D0', core: '#323A46', leather: '#5A3A22', pad: '#2E435A', glow: '#38D6FF' },
        epic: { crystal: '#8E6BF2', crystalDeep: '#5435A8', trim: '#C6B8D8', core: '#262334', leather: '#472E3A', pad: '#3B284E', glow: '#D46BFF' },
        legendary: { crystal: '#4AD4F5', crystalDeep: '#1E7EC4', trim: '#D4A24C', core: '#2C3340', leather: '#5A3A22', pad: '#8E2B38', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = shieldWidth * S;
    const H = shieldHeight * S;
    const L = strictLayout({
        S,
        W,
        H,
        halfW: W * 0.5,
        yTop: H * 0.44,
        yShoulder: H * 0.24,
        yMid: -H * 0.08,
        yBot: -H * 0.56,
        rimW: Math.max(0.056 * S, W * 0.115),
        zBack: 0.072 * S,
        coreThick: 0.026 * S,
        crystalThick: 0.028 * S,
        rimThick: 0.052 * S,
        rGrip: 0.021 * S,
        gripLen: 0.165 * S,
        coreY: H * 0.01,
        coreZ: 0.156 * S,
        medallionY: H * 0.255,
        rMedallion: Math.min(W * 0.135, 0.082 * S),
        rGem: Math.min(W * 0.085, 0.052 * S),
        rRivet: 0.012 * S
    });

    const matCrystal = makeMat('mat_shd_crystal', 'stone_mineral', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCrystalDeep = makeMat('mat_shd_crystal_deep', 'stone_mineral', {
        color: pal.crystalDeep, roughness: 0.18, metalness: 0.22, clearcoat: 0.55, clearcoatRoughness: 0.16
    });
    const matTrim = makeMat('mat_shd_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.25, metalness: 0.55, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });
    const matCore = makeMat('mat_shd_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80
    });
    const matLeather = makeMat('mat_shd_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPad = makeMat('mat_shd_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_shd_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shd_crystal) matByName.mat_shd_crystal.color.set(p.crystal);
        if (matByName.mat_shd_crystal_deep) matByName.mat_shd_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_shd_trim) matByName.mat_shd_trim.color.set(p.trim);
        if (matByName.mat_shd_core) matByName.mat_shd_core.color.set(p.core);
        if (matByName.mat_shd_leather) matByName.mat_shd_leather.color.set(p.leather);
        if (matByName.mat_shd_pad) matByName.mat_shd_pad.color.set(p.pad);
        if (matByName.mat_shd_gem) {
            matByName.mat_shd_gem.color.set(g);
            setDayEmissive(matByName.mat_shd_gem, g, 0.38);
            setNightEmissive(matByName.mat_shd_gem, g, 1.55);
        }
    });

    const makeKiteOutline = (wScale, yTopOff, yBotOff) => {
        const hw = L.halfW * wScale;
        const yt = L.yTop - yTopOff;
        const ys = L.yShoulder - yTopOff * 0.5;
        const ym = L.yMid;
        const yb = L.yBot + yBotOff;
        return [
            [0, yt],
            [-hw * 0.58, yt - 0.035 * S],
            [-hw, ys],
            [-hw * 0.86, ym],
            [-hw * 0.44, yb + (ym - yb) * 0.44],
            [0, yb],
            [hw * 0.44, yb + (ym - yb) * 0.44],
            [hw * 0.86, ym],
            [hw, ys],
            [hw * 0.58, yt - 0.035 * S]
        ];
    };

    const outerPts = makeKiteOutline(1.0, 0, 0);
    const innerPts = makeKiteOutline(1.0 - (L.rimW * 2) / L.W, L.rimW * 0.95, L.rimW * 1.35);
    const facePts = makeKiteOutline(1.0 - (L.rimW * 1.4) / L.W, L.rimW * 0.72, L.rimW * 1.02);

    // Layer 1: Dark Metallic Backing Plate
    const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.coreThick, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.10);
    const backPlate = markNamedPart(makeMesh('shield_back_plate', backGeo, matCore));
    backPlate.position.set(0, 0, L.zBack + L.coreThick * 0.5);
    animGroup.add(backPlate);
    backGeo.dispose();

    // Layer 2: Faceted Crystal Facade Plate + Raised Inner Prism Facet
    const crystalFaceGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(facePts, L.crystalThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    })), 0.16);
    const crystalFace = markNamedPart(makeMesh('shield_crystal_face', crystalFaceGeo, matCrystal));
    crystalFace.position.set(0, 0, L.zBack + L.coreThick + L.crystalThick * 0.5 - 0.004 * S);
    animGroup.add(crystalFace);
    crystalFaceGeo.dispose();

    const innerPrismPts = makeKiteOutline(0.56, L.rimW * 1.85, L.rimW * 2.55);
    const prismGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(innerPrismPts, 0.018 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    })), 0.18);
    const crystalPrism = markNamedPart(makeMesh('shield_crystal_prism', prismGeo, matCrystalDeep));
    crystalPrism.position.set(0, -0.025 * S, L.zBack + L.coreThick + L.crystalThick + 0.004 * S);
    animGroup.add(crystalPrism);
    prismGeo.dispose();

    // Layer 3: Sculpted Beveled Metallic Rim Frame + Crown, Chape & Corner Clasps
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.rimThick, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [innerPts]
    }), 0.15);
    const rimMesh = markNamedPart(makeMesh('shield_rim_frame', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.zBack + L.coreThick * 0.5 + 0.024 * S);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const crownPts = [
        [-L.halfW * 0.44, L.yTop - 0.036 * S],
        [-L.halfW * 0.24, L.yTop + 0.032 * S],
        [0, L.yTop + 0.068 * S],
        [L.halfW * 0.24, L.yTop + 0.032 * S],
        [L.halfW * 0.44, L.yTop - 0.036 * S],
        [L.halfW * 0.28, L.yTop - 0.068 * S],
        [0, L.yTop - 0.042 * S],
        [-L.halfW * 0.28, L.yTop - 0.068 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.rimThick + 0.014 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const crownMesh = markNamedPart(makeMesh('shield_crown_crest', crownGeo, matTrim));
    crownMesh.position.set(0, 0, L.zBack + L.coreThick * 0.5 + 0.028 * S);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const chapePts = [
        [-L.halfW * 0.34, L.yBot + 0.175 * S],
        [0, L.yBot + 0.125 * S],
        [L.halfW * 0.34, L.yBot + 0.175 * S],
        [L.halfW * 0.22, L.yBot + 0.062 * S],
        [0, L.yBot - 0.045 * S],
        [-L.halfW * 0.22, L.yBot + 0.062 * S]
    ];
    const chapeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chapePts, L.rimThick + 0.012 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.16);
    const chapeMesh = markNamedPart(makeMesh('shield_bottom_chape', chapeGeo, matTrim));
    chapeMesh.position.set(0, 0, L.zBack + L.coreThick * 0.5 + 0.026 * S);
    animGroup.add(chapeMesh);
    chapeGeo.dispose();

    // Sculpted Shoulder Corner Clasps & Perimeter Rivets
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.095 * S, L.rimThick + 0.018 * S, 0.014 * S, 2, 2.4), 0.14);
    for (const sx of [-1, 1]) {
        const clasp = makeMesh(`shield_shoulder_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matCore);
        clasp.position.set(sx * (L.halfW - 0.018 * S), L.yShoulder, L.zBack + L.coreThick * 0.5 + 0.028 * S);
        clasp.rotation.z = sx * -0.18;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetCoords = [
        [-L.halfW * 0.54, L.yTop - 0.055 * S],
        [L.halfW * 0.54, L.yTop - 0.055 * S],
        [-L.halfW * 0.90, L.yShoulder - 0.01 * S],
        [L.halfW * 0.90, L.yShoulder - 0.01 * S],
        [-L.halfW * 0.78, L.yMid],
        [L.halfW * 0.78, L.yMid],
        [-L.halfW * 0.36, L.yBot + 0.21 * S],
        [L.halfW * 0.36, L.yBot + 0.21 * S]
    ];
    const zRivetFront = L.zBack + L.coreThick * 0.5 + 0.024 * S + L.rimThick * 0.5 + 0.002 * S;
    for (let i = 0; i < rivetCoords.length; i++) {
        const riv = makeMesh(`shield_rim_rivet_${i + 1}`, rivetGeo, matCore);
        riv.position.set(rivetCoords[i][0], rivetCoords[i][1], zRivetFront);
        riv.scale.set(1, 1, 0.65);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Vertical & Horizontal Structural Crystal Ribs (Stepped cleanly in Z)
    const zRib = L.zBack + L.coreThick + L.crystalThick + 0.010 * S;
    const ribVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, (L.yTop - L.yBot) * 0.76, 0.018 * S, 0.006 * S, 2, 2.4), 0.14);
    const ribV = makeMesh('shield_center_rib_v', ribVGeo, matTrim);
    ribV.position.set(0, (L.yTop + L.yBot) * 0.5 + 0.015 * S, zRib);
    animGroup.add(ribV);
    ribVGeo.dispose();

    const ribHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.74, 0.032 * S, 0.022 * S, 0.006 * S, 2, 2.4), 0.14);
    const ribH = makeMesh('shield_center_rib_h', ribHGeo, matTrim);
    ribH.position.set(0, L.coreY, zRib + 0.006 * S);
    animGroup.add(ribH);
    ribHGeo.dispose();

    // Unobstructed Upper Heraldic Medallion + 512px Circular Crest Decal
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.008 * S],
        [L.rMedallion * 0.92, 0.018 * S], [0, 0.018 * S]
    ], 16, null, 35);
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('shield_heraldic_medallion', bakeConvexEdgeHighlight(medGeo, 0.12), matCore));
    medMesh.position.set(0, L.medallionY, zRib + 0.008 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const crestDecalMat = makeCanvasDecal('mat_shd_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.15);
        ctx2d.lineTo(w * 0.67, cy);
        ctx2d.lineTo(cx, h * 0.85);
        ctx2d.lineTo(w * 0.33, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = w * 0.025;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.24);
        ctx2d.lineTo(w * 0.60, cy);
        ctx2d.lineTo(cx, h * 0.76);
        ctx2d.lineTo(w * 0.40, cy);
        ctx2d.closePath();
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.32 });
    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('shield_crest_decal', medMesh, crestDecalMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 4: Central Core Bezel & Spinning Energy Core (`core_pivot`)
    const rBezel = L.rGem * 1.55;
    const bezelGeo = makeLatheProfile([
        [0, 0], [rBezel, 0], [rBezel * 1.06, 0.012 * S],
        [rBezel * 0.82, 0.032 * S], [rBezel * 0.62, 0.024 * S], [0, 0.014 * S]
    ], 12, null, 35);
    bezelGeo.rotateX(Math.PI * 0.5);
    const bezelMesh = markNamedPart(makeMesh('shield_core_bezel', bakeConvexEdgeHighlight(bezelGeo, 0.15), matTrim));
    bezelMesh.position.set(0, L.coreY, zRib + 0.010 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.038 * S, 0.024 * S, 0.005 * S, 2, 2.3), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const prong = makeMesh(`shield_core_prong_${i + 1}`, prongGeo, matCore);
        prong.position.set(Math.cos(ang) * rBezel * 0.84, L.coreY + Math.sin(ang) * rBezel * 0.84, zRib + 0.028 * S);
        prong.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.20);
    gemGeo.scale(0.86, 1.25, 0.72);
    const coreGem = markNamedPart(makeMesh('shield_core_crystal', gemGeo, matGem, false));
    corePivot.add(coreGem);
    gemGeo.dispose();

    // Optional Structure Knob: Perimeter Faceted Crystal Wing-Shards & Bottom Spear Shard
    if (hasCrystalSpines) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.024 * S, 0.014 * S], [0.032 * S, 0.055 * S], [0.016 * S, 0.125 * S], [0, 0.155 * S]
        ], 6)), 0.18);
        const socketCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.046 * S, 0.010 * S, 2, 2.4), 0.12);

        const shardSpecs = [
            { y: L.yShoulder + 0.045 * S, xFrac: 0.96, tiltZ: 0.62, sc: 1.05, tag: 'upper' },
            { y: L.yMid + 0.08 * S, xFrac: 0.88, tiltZ: 1.02, sc: 0.92, tag: 'mid' },
            { y: L.yBot + 0.30 * S, xFrac: 0.58, tiltZ: 1.48, sc: 0.78, tag: 'lower' }
        ];
        const zShard = L.zBack + L.coreThick * 0.5 + 0.024 * S;
        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'l' : 'r';
            for (const sp of shardSpecs) {
                const collar = makeMesh(`shield_shard_collar_${sp.tag}_${sTag}`, socketCollarGeo, matTrim);
                collar.position.set(sx * (L.halfW * sp.xFrac - 0.010 * S), sp.y, zShard);
                collar.rotation.z = sx * -sp.tiltZ;
                animGroup.add(collar);

                const shard = makeMesh(`shield_crystal_shard_${sp.tag}_${sTag}`, shardGeo, matCrystal);
                shard.position.set(sx * (L.halfW * sp.xFrac - 0.008 * S), sp.y, zShard);
                shard.rotation.z = sx * -sp.tiltZ;
                shard.scale.set(sp.sc, sp.sc, sp.sc);
                animGroup.add(shard);
            }
        }

        const tipShard = makeMesh('shield_chape_crystal_tip', shardGeo, matGem, false);
        tipShard.position.set(0, L.yBot + 0.015 * S, zShard);
        tipShard.rotation.z = Math.PI;
        tipShard.scale.set(0.95, 1.08, 0.85);
        animGroup.add(tipShard);

        // Asymmetric Hero Accent: Upper-left twin crystal cluster
        const asymShard = makeMesh('shield_asym_accent_shard', shardGeo, matGem, false);
        asymShard.position.set(L.halfW * 0.56, L.yTop - 0.032 * S, zShard + 0.004 * S);
        asymShard.rotation.z = -0.32;
        asymShard.scale.set(0.68, 0.72, 0.68);
        animGroup.add(asymShard);

        shardGeo.dispose();
        socketCollarGeo.dispose();
    }

    // Layer 5: Ergonomic Rear Assembly (`-Z` face — Grip at [0,0,0], Arm Cushion, Dual Straps & Buckles, X-Bracing)
    const gripGeo = makeLatheProfile([
        [0, -L.gripLen * 0.52],
        [L.rGrip * 1.18, -L.gripLen * 0.48],
        [L.rGrip * 0.96, -L.gripLen * 0.34],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.96, L.gripLen * 0.34],
        [L.rGrip * 1.18, L.gripLen * 0.48],
        [0, L.gripLen * 0.52]
    ], 12, null, 35);
    const gripMesh = markNamedPart(makeMesh('shield_grip_bar', gripGeo, matCore));
    gripMesh.position.set(0, 0, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -L.gripLen * 0.36, L.gripLen * 0.36, {
        turns: 4.5, thickness: 0.005 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const wrapMesh = makeMesh('shield_grip_wrap', wrapGeo, matLeather);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // Forged Steel Grip Brackets connecting [0, 0, 0] handle to rear backplate
    for (const sy of [-1, 1]) {
        const yB = sy * (L.gripLen * 0.44);
        makeStrutBetween(`shield_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, [0, yB, 0], [0, yB * 1.18, L.zBack + 0.012 * S], [0.013 * S, 0.015 * S], matCore, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
    }

    // Rear Quilted Forearm Cushion Pad
    const padW = L.W * 0.42;
    const padH = L.H * 0.36;
    const padGeo = makeRoundedBox(padW, padH, 0.026 * S, 0.012 * S, 2, 2.4);
    const padMesh = markNamedPart(makeMesh('shield_rear_arm_pad', padGeo, matPad));
    padMesh.position.set(0, 0.02 * S, L.zBack - 0.004 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    // Dual Arched Leather Forearm Straps + Brass Buckles
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.3), 0.12);
    const strapYs = [0.16 * S, -0.17 * S];
    for (let i = 0; i < strapYs.length; i++) {
        const sy = strapYs[i];
        const spanX = padW * 0.52;
        const archZ = -0.022 * S;
        const strapGeo = makeTaperedTube([
            [-spanX, sy, L.zBack + 0.010 * S],
            [-spanX * 0.68, sy, archZ + 0.024 * S],
            [0, sy, archZ],
            [spanX * 0.68, sy, archZ + 0.024 * S],
            [spanX, sy, L.zBack + 0.010 * S]
        ], 0.014 * S, 14, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
        const strapMesh = markNamedPart(makeMesh(`shield_arm_strap_${i + 1}`, strapGeo, matLeather));
        animGroup.add(strapMesh);
        strapGeo.dispose();

        const buckle = makeMesh(`shield_strap_buckle_${i + 1}`, buckleGeo, matTrim);
        buckle.position.set(spanX * 0.48, sy, archZ + 0.016 * S);
        buckle.rotation.y = 0.42;
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    // Rear Structural Reinforcing Struts (Stepped cleanly behind backplate)
    const zBrace = L.zBack + 0.004 * S;
    makeStrutBetween('shield_back_brace_tl', [-L.halfW * 0.68, L.yShoulder, zBrace], [0, 0.04 * S, zBrace], 0.010 * S, matTrim, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('shield_back_brace_tr', [L.halfW * 0.68, L.yShoulder, zBrace], [0, 0.04 * S, zBrace], 0.010 * S, matTrim, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween('shield_back_brace_bot', [0, L.yBot + 0.14 * S, zBrace], [0, -0.06 * S, zBrace], 0.011 * S, matTrim, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, L.coreY, L.coreZ + L.rGem * 1.15], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_shield_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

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