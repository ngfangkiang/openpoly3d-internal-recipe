// Asset: iron_shortbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged iron recurve shortbow with wood belly inlays, leather spiral grip, brass hardware & prismatic string nock.
export const meta = {
    id: 'iron_shortbow',
    name: 'Iron Shortbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'bowstring_draw', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'shortbow', 'ranger', 'iron', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'forged_iron', options: ['forged_iron', 'dark_steel', 'gilded_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.26, step: 0.06 },
        limbRecurve: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.32, step: 0.04 },
        hasSightGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Hunter Shortbow', values: { finish: 'forged_iron', accentColor: '', bowHeight: 1.08, limbRecurve: 0.24, hasSightGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Recurve', values: { finish: 'dark_steel', accentColor: '', bowHeight: 0.90, limbRecurve: 0.16, hasSightGuard: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Heavy Warbow', values: { finish: 'gilded_iron', accentColor: '', bowHeight: 1.26, limbRecurve: 0.32, hasSightGuard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember-Runed Shortbow', values: { finish: 'dark_steel', accentColor: '#FF9E2C', bowHeight: 1.14, limbRecurve: 0.28, hasSightGuard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bareback Field Bow', values: { finish: 'forged_iron', accentColor: '#00E5FF', bowHeight: 1.02, limbRecurve: 0.20, hasSightGuard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steel_hunting_arrow', 'ranger_leather_quiver', 'iron_buckler_shield', 'forged_hunter_dagger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['forged_iron', 'dark_steel', 'gilded_iron'], 'forged_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 0.90, 1.26, 1.08);
    const limbRecurve = clamp(options.limbRecurve, 0.16, 0.32, 0.24);
    const hasSightGuard = options.hasSightGuard !== undefined ? Boolean(options.hasSightGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ finish, accentColor, bowHeight, limbRecurve, hasSightGuard, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_iron' ? 'epic' : 'rare'
    });

    const PALETTES = {
        forged_iron: {
            ironBright: '#9EAAB8', ironDark: '#3A414A', brass: '#D4A24C',
            wood: '#8C5C34', leather: '#5A3A22', wrap: '#462B18',
            string: '#E6DCC8', tassel: '#3B8C5A', glow: '#FF9E2C'
        },
        dark_steel: {
            ironBright: '#6E7886', ironDark: '#2A3038', brass: '#B08944',
            wood: '#6E4726', leather: '#3F2B20', wrap: '#2D1E16',
            string: '#D2C8B6', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        gilded_iron: {
            ironBright: '#B8C4D0', ironDark: '#353C46', brass: '#E2B354',
            wood: '#9C6B3F', leather: '#5E3824', wrap: '#4A281A',
            string: '#EFE6D2', tassel: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[finish] || PALETTES.forged_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bowH = bowHeight * S;
    const halfH = bowH * 0.5;
    const recurveD = limbRecurve * S;
    const stringZ = -recurveD * 0.86;
    const arrowRestY = 0.098 * S;
    const muzzleZ = hasSightGuard ? 0.132 * S : 0.072 * S;

    const L = strictLayout({
        S,
        bowH,
        halfH,
        recurveD,
        riserThickX: 0.044 * S,
        riserHalfH: 0.172 * S,
        rGrip: 0.025 * S,
        gripYBot: -0.088 * S,
        gripYTop: 0.072 * S,
        arrowRestY,
        pocketY: 0.168 * S,
        pocketZ: 0.012 * S,
        stringZ,
        muzzleZ,
        rString: 0.0045 * S,
        rBolt: 0.0105 * S,
        rGem: 0.021 * S,
        hasSightGuard
    });

    const matIronBright = makeMat('mat_bow_iron_bright', 'metal_hardware', {
        color: pal.ironBright, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matIronDark = makeMat('mat_bow_iron_dark', 'metal_hardware', {
        color: pal.ironDark, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_bow_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_bow_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWrap = makeMat('mat_bow_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.forged_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_iron_bright) matByName.mat_bow_iron_bright.color.set(p.ironBright);
        if (matByName.mat_bow_iron_dark) matByName.mat_bow_iron_dark.color.set(p.ironDark);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_wood) matByName.mat_bow_wood.color.set(p.wood);
        if (matByName.mat_bow_leather) matByName.mat_bow_leather.color.set(p.leather);
        if (matByName.mat_bow_wrap) matByName.mat_bow_wrap.color.set(p.wrap);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.25);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // 1. Sculpted Forged Iron Riser & Ergonomic Leather Grip (centered at [0, 0, 0])
    const riserPts = [
        [-0.018 * S, -L.riserHalfH],
        [0.036 * S, -L.riserHalfH],
        [0.044 * S, -0.108 * S],
        [0.022 * S, -0.072 * S],
        [0.024 * S, 0.064 * S],
        [0.046 * S, 0.098 * S],
        [0.042 * S, L.riserHalfH],
        [-0.018 * S, L.riserHalfH],
        [-0.028 * S, 0.088 * S],
        [-0.016 * S, 0.0],
        [-0.026 * S, -0.096 * S]
    ];
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(riserPts, L.riserThickX, 0.008 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.14);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matIronDark));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const gripProfile = [
        [0, L.gripYBot],
        [L.rGrip * 0.94, L.gripYBot],
        [L.rGrip * 1.12, L.gripYBot + 0.028 * S],
        [L.rGrip * 0.96, -0.024 * S],
        [L.rGrip * 1.08, 0.014 * S],
        [L.rGrip * 0.92, L.gripYTop - 0.018 * S],
        [L.rGrip * 0.96, L.gripYTop],
        [0, L.gripYTop]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 16, [0.92, 1.0, 1.24]);
    const gripMesh = markNamedPart(makeMesh('bow_grip_handle', gripGeo, matLeather));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y) => {
        const t = (y - L.gripYBot) / (L.gripYTop - L.gripYBot);
        return L.rGrip * (0.98 + 0.09 * Math.sin(t * Math.PI));
    }, L.gripYBot + 0.012 * S, L.gripYTop - 0.012 * S, {
        turns: 5.5, samples: 64, thickness: 0.0055 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const wrapMesh = markNamedPart(makeMesh('bow_grip_wrap', wrapGeo, matWrap));
    wrapMesh.scale.set(0.92, 1.0, 1.24);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.24, 0.024 * S, 0.068 * S, 0.006 * S, 2, 2.5));
    const collarTop = makeMesh('bow_grip_collar_top', collarGeo, matBrass);
    collarTop.position.set(0, L.gripYTop + 0.006 * S, 0.004 * S);
    animGroup.add(collarTop);
    const collarBot = makeMesh('bow_grip_collar_bot', collarGeo, matBrass);
    collarBot.position.set(0, L.gripYBot - 0.006 * S, 0.004 * S);
    animGroup.add(collarBot);
    collarGeo.dispose();

    // Asymmetric Arrow Shelf (+X side) & Strike Pad
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.056 * S, 0.005 * S, 2, 2.4));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matIronBright));
    arrowShelf.position.set(L.riserThickX * 0.5 + 0.011 * S, L.arrowRestY - 0.008 * S, 0.022 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const padGeo = makeRoundedBox(0.026 * S, 0.007 * S, 0.044 * S, 0.0025 * S, 2, 2.2);
    const shelfPad = makeMesh('bow_shelf_pad', padGeo, matLeather);
    shelfPad.position.set(L.riserThickX * 0.5 + 0.011 * S, L.arrowRestY + 0.002 * S, 0.022 * S);
    animGroup.add(shelfPad);
    padGeo.dispose();

    // Front Riser Crest Plate + Canvas Emblem Decal
    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.12, 0.054 * S, 0.020 * S, 0.005 * S, 2, 2.5));
    const crestPlate = markNamedPart(makeMesh('bow_riser_crest_plate', crestGeo, matIronBright));
    crestPlate.position.set(0, 0.132 * S, 0.046 * S);
    animGroup.add(crestPlate);
    crestGeo.dispose();

    const emblemMat = makeCanvasDecal('mat_bow_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.ironDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.78, h * 0.58);
        ctx2d.lineTo(w * 0.58, h * 0.54);
        ctx2d.lineTo(w * 0.58, h * 0.84);
        ctx2d.lineTo(w * 0.42, h * 0.84);
        ctx2d.lineTo(w * 0.42, h * 0.54);
        ctx2d.lineTo(w * 0.22, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.32 });
    mountSurfaceDecal('bow_riser_emblem', crestPlate, emblemMat, [0.036 * S, 0.042 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Lower Riser Brass Bezel & Core Focus Gem (core_pivot)
    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.14, 0.048 * S, 0.022 * S, 0.007 * S, 2, 2.5));
    const gemBezel = makeMesh('bow_gem_bezel', bezelGeo, matBrass);
    gemBezel.position.set(0, -0.128 * S, 0.040 * S);
    animGroup.add(gemBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -0.128 * S, 0.052 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('bow_focus_gem', gemGeo, matGem, false);
    gemMesh.scale.set(0.82, 1.12, 0.62);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // 2. Symmetric Upper & Lower Limb Pockets, Forged Iron Recurve Limbs, Wood Inlays & Siyah Nocks
    const limbSpan = L.halfH - 0.150 * S;
    const evalLimbPt = (sy, t) => {
        const y = sy * (0.150 * S + limbSpan * (t + 0.08 * Math.sin(t * Math.PI)));
        const z = (0.014 * S) * (1 - t)
            - L.recurveD * (1.14 * t * t - 0.14 * t * t * t)
            + L.recurveD * 0.16 * Math.pow(Math.max(0, t - 0.62) / 0.38, 2);
        return [0, y, z];
    };

    const hexLimbProfile = [
        [0.50, 0.0], [0.34, 0.50], [-0.34, 0.50],
        [-0.50, 0.0], [-0.34, -0.50], [0.34, -0.50]
    ];
    const bellyProfile = [
        [0.46, -0.10], [0.32, 0.50], [-0.32, 0.50],
        [-0.46, -0.10], [-0.34, -0.50], [0.34, -0.50]
    ];
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
    const nockTips = {};

    for (const sy of [1, -1]) {
        const tag = sy > 0 ? 'u' : 'l';

        // Limb Pocket Housing & Brass Clamp
        const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.38, 0.082 * S, 0.074 * S, 0.011 * S, 2, 2.5));
        const pocketMesh = markNamedPart(makeMesh(`bow_pocket_sleeve_${tag}`, pocketGeo, matIronDark));
        pocketMesh.position.set(0, sy * L.pocketY, L.pocketZ);
        pocketMesh.rotation.x = sy * -0.22;
        animGroup.add(pocketMesh);
        pocketGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.riserThickX * 1.54, 0.032 * S, 0.084 * S, 0.007 * S, 2, 2.5));
        const clampMesh = makeMesh(`bow_pocket_clamp_${tag}`, clampGeo, matBrass);
        clampMesh.position.set(0, sy * (L.pocketY + 0.022 * S), L.pocketZ - 0.004 * S);
        clampMesh.rotation.x = sy * -0.22;
        animGroup.add(clampMesh);
        clampGeo.dispose();

        for (const sx of [-1, 1]) {
            const bolt = makeMesh(`bow_pocket_bolt_${tag}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.riserThickX * 0.72), sy * (L.pocketY - 0.008 * S), L.pocketZ + 0.006 * S);
            animGroup.add(bolt);
        }

        // Forged Iron Recurve Limb (Lofted Hex Bevel)
        const limbSamples = 9;
        const limbPath = [];
        const limbStations = [];
        for (let i = 0; i <= limbSamples; i++) {
            const t = i / limbSamples;
            limbPath.push(evalLimbPt(sy, t));
            const wLimb = (0.056 - 0.032 * Math.pow(t, 0.85)) * S;
            const dLimb = (0.026 - 0.012 * Math.pow(t, 0.90)) * S;
            limbStations.push({ t, profile: hexLimbProfile, scaleX: wLimb, scaleY: dLimb });
        }
        const limbGeo = bakeConvexEdgeHighlight(makeLoftSurface(limbPath, limbStations, {
            tubularSeg: 18, normalHint: [1, 0, 0], smoothCapNormals: false
        }), 0.15);
        const limbMesh = markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matIronBright));
        animGroup.add(limbMesh);
        limbGeo.dispose();

        // Laminated Hardwood Belly Inlay along inner (-Z) face
        const bellyPath = [];
        const bellyStations = [];
        for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            const t = 0.08 + u * 0.68;
            const pt = evalLimbPt(sy, t);
            bellyPath.push([0, pt[1], pt[2] - 0.007 * S]);
            const wInlay = (0.034 - 0.016 * t) * S;
            const dInlay = (0.014 - 0.005 * t) * S;
            bellyStations.push({ t: u, profile: bellyProfile, scaleX: wInlay, scaleY: dInlay });
        }
        const bellyGeo = makeLoftSurface(bellyPath, bellyStations, {
            tubularSeg: 12, normalHint: [1, 0, 0], smoothCapNormals: false
        });
        animGroup.add(makeMesh(`bow_limb_belly_${tag}`, bellyGeo, matWood));
        bellyGeo.dispose();

        // Mid-Limb Brass Band & Localized Night Rune Gem
        const midPt = evalLimbPt(sy, 0.48);
        const midNext = evalLimbPt(sy, 0.52);
        const midPitch = Math.atan2(midNext[2] - midPt[2], midNext[1] - midPt[1]);
        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.030 * S, 0.006 * S, 2, 2.4));
        const bandMesh = makeMesh(`bow_limb_band_${tag}`, bandGeo, matBrass);
        bandMesh.position.set(0, midPt[1], midPt[2]);
        bandMesh.rotation.x = midPitch;
        animGroup.add(bandMesh);
        bandGeo.dispose();

        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        const runeMesh = makeMesh(`bow_limb_rune_${tag}`, runeGeo, matGem, false);
        runeMesh.position.set(0, midPt[1], midPt[2] + 0.015 * S);
        runeMesh.scale.set(0.85, 1.35, 0.55);
        runeMesh.rotation.x = midPitch;
        animGroup.add(runeMesh);
        runeGeo.dispose();

        // Sculpted Recurve Siyah Nock Tip
        const tipPt = evalLimbPt(sy, 1.0);
        const preTipPt = evalLimbPt(sy, 0.92);
        const tipDir = new THREE.Vector3(0, tipPt[1] - preTipPt[1], tipPt[2] - preTipPt[2]).normalize();
        const tipQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tipDir);

        const nockProfile = [
            [0, -0.022 * S], [0.015 * S, -0.022 * S], [0.018 * S, -0.004 * S],
            [0.011 * S, 0.012 * S], [0.016 * S, 0.026 * S], [0.013 * S, 0.042 * S],
            [0.005 * S, 0.056 * S], [0, 0.060 * S]
        ];
        const nockGeo = bakeConvexEdgeHighlight(makeLatheProfile(nockProfile, 12, [0.85, 1.0, 1.15]));
        const nockMesh = markNamedPart(makeMesh(`bow_nock_cap_${tag}`, nockGeo, matBrass));
        nockMesh.position.set(tipPt[0], tipPt[1], tipPt[2]);
        nockMesh.quaternion.copy(tipQuat);
        animGroup.add(nockMesh);
        nockGeo.dispose();

        const grooveLocal = new THREE.Vector3(0, 0.012 * S, -0.006 * S).applyQuaternion(tipQuat);
        nockTips[tag] = [tipPt[0] + grooveLocal.x, tipPt[1] + grooveLocal.y, tipPt[2] + grooveLocal.z];
    }
    boltGeo.dispose();

    // 3. Taut Braided Bowstring & Prismatic Nock Serving (string_nock_pivot)
    const nockAnchor = [0, L.arrowRestY, L.stringZ];
    const strUpGeo = makeTaperedTube([nockTips.u, nockAnchor], L.rString, 6, 8);
    animGroup.add(markNamedPart(makeMesh('bow_string_upper', strUpGeo, matString, false)));
    strUpGeo.dispose();

    const strLowGeo = makeTaperedTube([nockAnchor, nockTips.l], L.rString, 6, 8);
    animGroup.add(markNamedPart(makeMesh('bow_string_lower', strLowGeo, matString, false)));
    strLowGeo.dispose();

    const nockPivot = markNamedPart(mountPivotAtLocal('string_nock_pivot', animGroup, nockAnchor, {
        role: 'bowstring_draw', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.22 * S, 0] }, defaultOpenRatio: 0
    }));
    const servingProfile = [
        [0, -0.048 * S], [0.0075 * S, -0.048 * S], [0.009 * S, -0.036 * S],
        [0.0085 * S, 0.036 * S], [0.0075 * S, 0.048 * S], [0, 0.048 * S]
    ];
    const servingGeo = makeLatheProfile(servingProfile, 10);
    nockPivot.add(makeMesh('bow_string_serving', servingGeo, matWrap, false));
    servingGeo.dispose();

    const beadGeo = new THREE.TorusGeometry(0.0092 * S, 0.0032 * S, 6, 10);
    for (const dy of [-0.014 * S, 0.014 * S]) {
        const bead = makeMesh(`bow_nock_bead_${dy > 0 ? 'u' : 'l'}`, beadGeo, matBrass, false);
        bead.position.set(0, dy, 0);
        bead.rotation.x = Math.PI * 0.5;
        nockPivot.add(bead);
    }
    beadGeo.dispose();

    // 4. Optional Sight Guard, Knuckle Bow, Limb Wing Flanges & Skinned Hunter Tassel (hasSightGuard)
    if (L.hasSightGuard) {
        const guardCurve = [
            [0, L.pocketY - 0.018 * S, 0.030 * S],
            [0, 0.115 * S, 0.096 * S],
            [0, 0.0, 0.112 * S],
            [0, -0.115 * S, 0.094 * S],
            [0, -(L.pocketY - 0.018 * S), 0.028 * S]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeTaperedTube(guardCurve, [0.016 * S, 0.014 * S, 0.018 * S, 0.014 * S, 0.016 * S], 16, 8, {
            profile: 'strap', aspect: 0.46, normalHint: [1, 0, 0]
        }), 0.12);
        animGroup.add(markNamedPart(makeMesh('bow_knuckle_guard', guardGeo, matIronDark)));
        guardGeo.dispose();

        // Asymmetric Forged Sight Bracket & Brass Aperture Ring (+X side, clear of +Z arrow corridor)
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, 0.030 * S, 0.004 * S, 2, 2.4));
        const sightBracket = makeMesh('bow_sight_bracket', bracketGeo, matIronBright);
        sightBracket.position.set(L.riserThickX * 0.5 + 0.016 * S, L.arrowRestY + 0.042 * S, 0.048 * S);
        animGroup.add(sightBracket);
        bracketGeo.dispose();

        const sightRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0052 * S, 8, 16);
        const sightRing = markNamedPart(makeMesh('bow_sight_ring', sightRingGeo, matBrass));
        sightRing.position.set(L.riserThickX * 0.5 + 0.042 * S, L.arrowRestY + 0.042 * S, 0.056 * S);
        animGroup.add(sightRing);
        sightRingGeo.dispose();

        const sightPinGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        const sightPin = makeMesh('bow_sight_pin', sightPinGeo, matGem, false);
        sightPin.position.set(L.riserThickX * 0.5 + 0.042 * S, L.arrowRestY + 0.042 * S, 0.056 * S);
        animGroup.add(sightPin);
        sightPinGeo.dispose();

        // Sculpted Iron Pocket Wing Flanges
        const finPts = [
            [0, -0.024 * S], [0.044 * S, -0.010 * S], [0.052 * S, 0.024 * S],
            [0.016 * S, 0.042 * S], [-0.012 * S, 0.020 * S]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.018 * S, 0.004 * S, {
            axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.14);
        for (const sy of [1, -1]) {
            const fin = makeMesh(`bow_limb_fin_${sy > 0 ? 'u' : 'l'}`, finGeo, matIronBright);
            fin.position.set(0, sy * (L.pocketY + 0.032 * S), L.pocketZ + 0.026 * S);
            if (sy < 0) fin.rotation.x = Math.PI;
            animGroup.add(fin);
        }
        finGeo.dispose();

        // Lower-Pocket Brass Charm Ring & Skinned Hunter Tassel (<= 0.14 * S)
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const charmRing = makeMesh('bow_tassel_ring', ringGeo, matBrass);
        charmRing.position.set(0, -(L.pocketY + 0.030 * S), L.pocketZ + 0.034 * S);
        animGroup.add(charmRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -(L.pocketY + 0.036 * S), L.pocketZ + 0.034 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_hunter_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.065 * S, 0.010 * S],
            [0.012 * S, -0.138 * S, 0.018 * S]
        ], [0.013 * S, 0.020 * S, 0.006 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 5. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowRestY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowRestY, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}