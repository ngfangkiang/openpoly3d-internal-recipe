// Asset: fire_starter_flint | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Survival Ferrocerium Rod, Forged Steel Striker, Knapped Flint & Tinder Kit
// Archetype: #6 loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'fire_starter_flint',
    name: 'Fire Starter Flint',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'survival_tool', 'fire_ignition'],
    sceneTags: ['flint', 'fire_starter', 'ferro_rod', 'survival', 'camping', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        kitTier: { type: 'select', group: 'style', default: 'ranger', options: ['bushcraft', 'ranger', 'expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rodLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasTinderBundle: { type: 'boolean', group: 'structure', default: true },
        hasStriker: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Fire Kit', values: { kitTier: 'ranger', accentColor: '', rodLength: 1.0, hasTinderBundle: true, hasStriker: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Ferro Rod', values: { kitTier: 'bushcraft', accentColor: '', rodLength: 0.80, hasTinderBundle: false, hasStriker: true, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Expedition Survival Set', values: { kitTier: 'expedition', accentColor: '', rodLength: 1.22, hasTinderBundle: true, hasStriker: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Ignited Ember Strike', values: { kitTier: 'ranger', accentColor: '#FF7A1A', rodLength: 1.05, hasTinderBundle: true, hasStriker: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimal Flint & Rod', values: { kitTier: 'bushcraft', accentColor: '#FF9E2C', rodLength: 0.95, hasTinderBundle: false, hasStriker: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['camp_lantern_brass', 'survival_canteen_leather', 'bushcraft_hatchet', 'campfire_stone_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const kitTier = pick(options.kitTier, ['bushcraft', 'ranger', 'expedition'], 'ranger');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rodLength = clamp(options.rodLength, 0.78, 1.25, 1.0);
    const hasTinderBundle = options.hasTinderBundle !== undefined ? Boolean(options.hasTinderBundle) : true;
    const hasStriker = options.hasStriker !== undefined ? Boolean(options.hasStriker) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ kitTier, accentColor, rodLength, hasTinderBundle, hasStriker, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'ranger_assassin',
        rarity: kitTier === 'expedition' ? 'epic' : kitTier === 'ranger' ? 'rare' : 'common'
    });

    const PALETTES = {
        bushcraft: { handle: '#9C6B3F', leather: '#5A3A22', leatherTrim: '#784E2E', cord: '#C8A46B', steel: '#525964', brass: '#D4A24C', ember: '#FF9E2C' },
        ranger: { handle: '#3B8C5A', leather: '#6E4726', leatherTrim: '#8A5B34', cord: '#D97B29', steel: '#B8C4D0', brass: '#D4A24C', ember: '#FF8822' },
        expedition: { handle: '#C93B4B', leather: '#3E3A38', leatherTrim: '#5A524E', cord: '#E59A38', steel: '#9AA6B4', brass: '#E0AE48', ember: '#FF5E2B' }
    };
    const pal = PALETTES[kitTier] || PALETTES.ranger;
    const emberHex = resolveHex(accentColor, pal.ember);
    const cordHex = resolveHex(accentColor, pal.cord);

    const padWVal = 0.40 * S * (0.86 + 0.14 * rodLength);
    const padDVal = 0.30 * S;
    const padHVal = 0.022 * S;
    const handleLenVal = 0.132 * S * rodLength;
    const ferroLenVal = 0.158 * S * rodLength;
    const totalRodLenVal = handleLenVal + ferroLenVal;
    const rHandleVal = 0.023 * S;
    const rRodVal = 0.0135 * S;

    const L = strictLayout({
        S,
        rodLength,
        padW: padWVal,
        padD: padDVal,
        padH: padHVal,
        padTopY: padHVal,
        handleLen: handleLenVal,
        ferroLen: ferroLenVal,
        totalRodLen: totalRodLenVal,
        rHandle: rHandleVal,
        rRod: rRodVal,
        rodZ: -0.008 * S,
        rodY: padHVal + rHandleVal - 0.005 * S,
        xStart: -totalRodLenVal * 0.48,
        ferruleX: -totalRodLenVal * 0.48 + handleLenVal,
        scrapeX: -totalRodLenVal * 0.48 + handleLenVal + ferroLenVal * 0.56,
        flintX: 0.095 * S,
        flintZ: 0.076 * S,
        rFlint: 0.038 * S,
        flintH: 0.046 * S,
        strikerX: -0.062 * S,
        strikerZ: 0.078 * S,
        tinderX: 0.024 * S,
        tinderZ: -0.088 * S,
        rCord: 0.0052 * S,
        rRivet: 0.0085 * S,
        rEmber: 0.0115 * S
    });

    const matLeather = makeMat('mat_leather_pad', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matLeatherTrim = makeMat('mat_leather_trim', 'cloth_accent', {
        color: pal.leatherTrim, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matHandle = makeMat('mat_handle_wood', 'wood_natural', {
        color: pal.handle, roughness: 0.64, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matFerro = makeMat('mat_ferro_rod', 'secondary_trim', {
        color: '#2F353D', roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matSteel = makeMat('mat_steel_striker', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFlint = makeMat('mat_flint_stone', 'stone_mineral', {
        color: '#464E58', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matCortex = makeMat('mat_flint_cortex', 'stone_mineral', {
        color: '#C7BFA8', roughness: 0.91, metalness: 0.0, microKind: 'stone'
    });
    const matCord = makeMat('mat_paracord', 'primary_surface', {
        color: cordHex, roughness: 0.74, metalness: 0.0, microKind: 'woven_basket'
    });
    const matTinder = makeMat('mat_tinder_wood', 'wood_natural', {
        color: '#B6824B', roughness: 0.86, metalness: 0.0, microKind: 'bark'
    });
    const matChar = makeMat('mat_char_cloth', 'cloth_accent', {
        color: '#2B2B2E', roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#4A2E1A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.50);
        ctx.quadraticCurveTo(cx + r * 0.36, cy + r * 0.04, cx, cy + r * 0.34);
        ctx.quadraticCurveTo(cx - r * 0.36, cy + r * 0.04, cx, cy - r * 0.50);
        ctx.fill();
        ctx.fillStyle = '#FFF0C4';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.22);
        ctx.quadraticCurveTo(cx + r * 0.16, cy + r * 0.08, cx, cy + r * 0.26);
        ctx.quadraticCurveTo(cx - r * 0.16, cy + r * 0.08, cx, cy - r * 0.22);
        ctx.fill();
        ctx.fillStyle = '#E8D5B5';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPARK', cx, cy + r * 0.58, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.kitTier] || PALETTES.ranger;
        const eHex = rHex(applied.accentColor, p.ember);
        const cHex = rHex(applied.accentColor, p.cord);
        if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.handle);
        if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
        if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.leatherTrim);
        if (matByName.mat_steel_striker) matByName.mat_steel_striker.color.set(p.steel);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_paracord) matByName.mat_paracord.color.set(cHex);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(eHex);
            setDayEmissive(matByName.mat_ember_core, eHex, 0.32);
            setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
        }
    });

    // 1. Stitched Leather Bushcraft Mat Foundation
    const matBaseGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.008 * S, 2, 2.4);
    const matBaseMesh = markNamedPart(makeMesh('tinder_mat_base', matBaseGeo, matLeather));
    matBaseMesh.position.set(0, L.padH * 0.5, 0);
    animGroup.add(matBaseMesh);
    matBaseGeo.dispose();

    const matWeltGeo = makeRoundedBox(L.padW - 0.016 * S, 0.006 * S, L.padD - 0.016 * S, 0.003 * S, 1, 2.3);
    const matWeltMesh = makeMesh('tinder_mat_welt', matWeltGeo, matLeatherTrim);
    matWeltMesh.position.set(0, L.padTopY + 0.001 * S, 0);
    animGroup.add(matWeltMesh);
    matWeltGeo.dispose();

    mountSurfaceDecal('tinder_mat_badge_decal', matBaseMesh, matStampDecal, [0.052 * S, 0.052 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0065 * S, offsetUV: [-0.132 * S, 0.090 * S], conformToSurface: 'auto'
    });

    const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rRivet, 0], [L.rRivet, 0.004 * S], [L.rRivet * 0.65, 0.0075 * S], [0, 0.008 * S]
    ], 10));
    const cornerOffX = L.padW * 0.5 - 0.022 * S;
    const cornerOffZ = L.padD * 0.5 - 0.022 * S;
    let rivIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`mat_corner_rivet_${rivIdx++}`, rivetGeo, matBrass);
            riv.position.set(sx * cornerOffX, L.padTopY + 0.002 * S, sz * cornerOffZ);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 2. Turned Ergonomic Handle + Brass Ferrule + Ferrocerium Rod
    const handleGeo = makeLatheProfile([
        [0, 0],
        [L.rHandle * 0.72, 0.004 * S],
        [L.rHandle * 0.94, L.handleLen * 0.14],
        [L.rHandle * 1.04, L.handleLen * 0.34],
        [L.rHandle * 0.88, L.handleLen * 0.56],
        [L.rHandle * 1.00, L.handleLen * 0.80],
        [L.rHandle * 0.84, L.handleLen],
        [0, L.handleLen]
    ], 16);
    const handleMesh = markNamedPart(makeMesh('ferro_handle_body', handleGeo, matHandle));
    handleMesh.rotation.z = -Math.PI * 0.5;
    handleMesh.position.set(L.xStart, L.rodY, L.rodZ);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripBandGeo = makeLatheProfile([
        [L.rHandle * 0.90, 0], [L.rHandle * 1.08, 0.003 * S], [L.rHandle * 1.08, 0.011 * S], [L.rHandle * 0.90, 0.014 * S]
    ], 14);
    for (const [gi, gFrac] of [0.24, 0.68].entries()) {
        const band = makeMesh(`handle_grip_band_${gi + 1}`, gripBandGeo, matLeatherTrim);
        band.rotation.z = -Math.PI * 0.5;
        band.position.set(L.xStart + L.handleLen * gFrac, L.rodY, L.rodZ);
        animGroup.add(band);
    }
    gripBandGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rHandle * 0.62, -0.008 * S], [L.rHandle * 0.80, 0.004 * S],
        [L.rHandle * 0.80, 0.014 * S], [0, 0.014 * S]
    ], 14));
    const pommelMesh = makeMesh('handle_pommel_cap', pommelGeo, matBrass);
    pommelMesh.rotation.z = -Math.PI * 0.5;
    pommelMesh.position.set(L.xStart, L.rodY, L.rodZ);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.0095 * S, 0.0032 * S, 8, 14);
    const eyeletMesh = makeMesh('lanyard_eyelet', eyeletGeo, matBrass);
    eyeletMesh.position.set(L.xStart - 0.012 * S, L.rodY, L.rodZ);
    eyeletMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [L.rHandle * 0.92, -0.004 * S], [L.rHandle * 0.96, 0.014 * S],
        [L.rRod * 1.24, 0.022 * S], [0, 0.022 * S]
    ], 14));
    const ferruleMesh = markNamedPart(makeMesh('handle_brass_ferrule', ferruleGeo, matBrass));
    ferruleMesh.rotation.z = -Math.PI * 0.5;
    ferruleMesh.position.set(L.ferruleX, L.rodY, L.rodZ);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const ferroGeo = makeLatheProfile([
        [0, 0], [L.rRod, 0], [L.rRod, L.ferroLen * 0.92],
        [L.rRod * 0.82, L.ferroLen], [0, L.ferroLen]
    ], 14);
    const ferroMesh = markNamedPart(makeMesh('ferro_rod_shaft', ferroGeo, matFerro));
    ferroMesh.rotation.z = -Math.PI * 0.5;
    ferroMesh.position.set(L.ferruleX + 0.014 * S, L.rodY, L.rodZ);
    animGroup.add(ferroMesh);
    ferroGeo.dispose();

    const scrapeGeo = makeRoundedBox(0.036 * S, 0.006 * S, L.rRod * 1.38, 0.002 * S, 1, 2.2);
    const scrapeMesh = makeMesh('ferro_scrape_groove', scrapeGeo, matSteel);
    scrapeMesh.position.set(L.scrapeX, L.rodY + L.rRod - 0.0015 * S, L.rodZ);
    animGroup.add(scrapeMesh);
    scrapeGeo.dispose();

    const cradleGeo = makeRoundedBox(0.044 * S, (L.rodY - L.padTopY) + 0.004 * S, L.rRod * 2.4, 0.004 * S, 1, 2.3);
    const cradleMesh = makeMesh('rod_leather_cradle', cradleGeo, matLeatherTrim);
    cradleMesh.position.set(L.ferruleX + L.ferroLen * 0.34, L.padTopY + (L.rodY - L.padTopY) * 0.45, L.rodZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const strapPts = [
        [L.ferruleX + L.ferroLen * 0.34, L.padTopY - 0.002 * S, L.rodZ - 0.028 * S],
        [L.ferruleX + L.ferroLen * 0.34, L.rodY + L.rRod * 0.4, L.rodZ - 0.022 * S],
        [L.ferruleX + L.ferroLen * 0.34, L.rodY + L.rRod + 0.006 * S, L.rodZ],
        [L.ferruleX + L.ferroLen * 0.34, L.rodY + L.rRod * 0.4, L.rodZ + 0.022 * S],
        [L.ferruleX + L.ferroLen * 0.34, L.padTopY - 0.002 * S, L.rodZ + 0.028 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0075 * S, 12, 6, { profile: 'strap', aspect: 0.45 });
    animGroup.add(makeMesh('rod_retainer_strap', strapGeo, matLeatherTrim));
    strapGeo.dispose();

    // 3. Braided Paracord Lanyard & Toggle Bead
    const cordPts = [
        [L.xStart - 0.012 * S, L.rodY, L.rodZ],
        [L.xStart - 0.030 * S, L.padTopY + 0.014 * S, L.rodZ + 0.014 * S],
        [L.xStart - 0.026 * S, L.padTopY + 0.006 * S, L.rodZ + 0.044 * S],
        [L.xStart + 0.004 * S, L.padTopY + 0.006 * S, L.rodZ + 0.056 * S],
        [L.xStart + 0.016 * S, L.padTopY + 0.008 * S, L.rodZ + 0.036 * S],
        [L.xStart - 0.012 * S, L.rodY - 0.002 * S, L.rodZ + 0.002 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 7, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('paracord_lanyard', cordGeo, matCord)));
    cordGeo.dispose();

    const toggleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.010 * S, 0.002 * S], [0.012 * S, 0.011 * S], [0.010 * S, 0.020 * S], [0, 0.022 * S]
    ], 8)));
    const toggleMesh = makeMesh('paracord_toggle_bead', toggleGeo, matBrass);
    toggleMesh.position.set(L.xStart - 0.008 * S, L.padTopY + 0.008 * S, L.rodZ + 0.052 * S);
    toggleMesh.rotation.set(Math.PI * 0.5, 0.35, 0.45);
    animGroup.add(toggleMesh);
    toggleGeo.dispose();

    // 4. Knapped Raw Flint Nodule & Chalky Cortex Bed
    const flintRawGeo = makeSmoothBlob(L.rFlint, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 2.3, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.96, seed: 41 });
    const flintGeo = bakeConvexEdgeHighlight(makeFaceted(flintRawGeo), 0.14);
    const flintMesh = markNamedPart(makeMesh('raw_flint_nodule', flintGeo, matFlint));
    flintMesh.position.set(L.flintX, L.padTopY + L.flintH * 0.42, L.flintZ);
    flintMesh.rotation.set((rand() - 0.5) * 0.06, 0.38, (rand() - 0.5) * 0.06);
    animGroup.add(flintMesh);
    flintGeo.dispose();

    const cortexGeo = makeFaceted(makeLatheProfile([
        [0, 0], [L.rFlint * 1.10, 0], [L.rFlint * 1.02, 0.011 * S], [0, 0.013 * S]
    ], 9, [1.14, 1.0, 0.94]));
    const cortexMesh = makeMesh('flint_cortex_base', cortexGeo, matCortex);
    cortexMesh.position.set(L.flintX, L.padTopY - 0.001 * S, L.flintZ);
    cortexMesh.rotation.y = 0.38;
    animGroup.add(cortexMesh);
    cortexGeo.dispose();

    // 5. Optional Forged High-Carbon C-Shaped Steel Striker
    if (hasStriker) {
        const strikerPts = [
            [-0.048 * S, -0.022 * S],
            [0.048 * S, -0.022 * S],
            [0.052 * S, -0.008 * S],
            [0.042 * S, 0.018 * S],
            [0.028 * S, 0.026 * S],
            [0.016 * S, 0.018 * S],
            [0.024 * S, 0.008 * S],
            [0.032 * S, -0.004 * S],
            [-0.032 * S, -0.004 * S],
            [-0.024 * S, 0.008 * S],
            [-0.016 * S, 0.018 * S],
            [-0.028 * S, 0.026 * S],
            [-0.042 * S, 0.018 * S],
            [-0.052 * S, -0.008 * S]
        ];
        const strikerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(strikerPts, 0.013 * S, 0.0028 * S, { axis: 'y', bevelSegments: 2 }));
        const strikerMesh = markNamedPart(makeMesh('steel_striker_body', strikerGeo, matSteel));
        strikerMesh.position.set(L.strikerX, L.padTopY + 0.006 * S, L.strikerZ);
        strikerMesh.rotation.y = -0.14;
        animGroup.add(strikerMesh);
        strikerGeo.dispose();

        const strikerWrapGeo = makeRoundedBox(0.032 * S, 0.017 * S, 0.020 * S, 0.004 * S, 1, 2.4);
        const strikerWrapMesh = makeMesh('striker_grip_wrap', strikerWrapGeo, matLeatherTrim);
        strikerWrapMesh.position.set(L.strikerX + 0.002 * S, L.padTopY + 0.008 * S, L.strikerZ + 0.014 * S);
        strikerWrapMesh.rotation.y = -0.14;
        animGroup.add(strikerWrapMesh);
        strikerWrapGeo.dispose();

        const strikerRivetGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.019 * S, 8);
        const strikerRivet = makeMesh('striker_brass_rivet', strikerRivetGeo, matBrass);
        strikerRivet.position.set(L.strikerX + 0.002 * S, L.padTopY + 0.009 * S, L.strikerZ + 0.014 * S);
        animGroup.add(strikerRivet);
        strikerRivetGeo.dispose();

        const tetherPts = [
            [L.xStart - 0.012 * S, L.rodY - 0.003 * S, L.rodZ + 0.006 * S],
            [L.strikerX - 0.056 * S, L.padTopY + 0.006 * S, L.rodZ + 0.040 * S],
            [L.strikerX - 0.034 * S, L.padTopY + 0.008 * S, L.strikerZ - 0.012 * S]
        ];
        const tetherGeo = makeTaperedTube(tetherPts, L.rCord * 0.78, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh('striker_tether_cord', tetherGeo, matCord));
        tetherGeo.dispose();
    }

    // 6. Optional Fatwood & Char-Cloth Tinder Bundle
    if (hasTinderBundle) {
        const stickGeo = makeRoundedBox(0.145 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2);
        const stickConfigs = [
            [0, 0.007, -0.012, 0.04],
            [0.006, 0.007, 0.012, -0.05],
            [-0.004, 0.020, 0.0, 0.02]
        ];
        for (const [si, [ox, oy, oz, ry]] of stickConfigs.entries()) {
            const stick = makeMesh(`tinder_fatwood_${si + 1}`, stickGeo, matTinder);
            stick.position.set(L.tinderX + ox * S, L.padTopY + oy * S, L.tinderZ + oz * S);
            stick.rotation.set(0, ry, (rand() - 0.5) * 0.03);
            animGroup.add(stick);
        }
        stickGeo.dispose();

        const charGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.015 * S, 0.056 * S], [0, 0.056 * S]
        ], 12);
        const charMesh = markNamedPart(makeMesh('tinder_charcloth_roll', charGeo, matChar));
        charMesh.rotation.z = -Math.PI * 0.5;
        charMesh.position.set(L.tinderX - 0.052 * S, L.padTopY + 0.015 * S, L.tinderZ + 0.024 * S);
        animGroup.add(charMesh);
        charGeo.dispose();

        const twineGeo = new THREE.TorusGeometry(0.024 * S, 0.0036 * S, 6, 14);
        for (const [ti, tx] of [-0.036, 0.036].entries()) {
            const twine = makeMesh(`tinder_twine_band_${ti + 1}`, twineGeo, matCord);
            twine.position.set(L.tinderX + tx * S, L.padTopY + 0.015 * S, L.tinderZ);
            twine.rotation.y = Math.PI * 0.5;
            twine.scale.set(1.15, 0.78, 1.0);
            animGroup.add(twine);
        }
        twineGeo.dispose();
    }

    // 7. Localized Ember & Spark Core Pivot (<= 10% accent emissive)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.scrapeX, L.rodY + L.rRod + 0.008 * S, L.rodZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004, bobHz: 1.5 }
    });

    const emberMainGeo = makeFaceted(makeSmoothBlob(L.rEmber, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 2.5, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.9, seed: 7 }));
    const emberMainMesh = markNamedPart(makeMesh('ember_core_main', emberMainGeo, matEmber, false));
    emberMainMesh.position.set(0, 0, 0);
    corePivot.add(emberMainMesh);
    emberMainGeo.dispose();

    const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.0052 * S, 0));
    for (const [ki, [kx, ky, kz, ks]] of [
        [1, 0.014, 0.012, 0.008, 1.0],
        [2, -0.012, 0.017, -0.009, 0.82]
    ].entries()) {
        const sp = makeMesh(`ember_spark_${ki + 1}`, sparkGeo, matEmber, false);
        sp.position.set(kx * S, ky * S, kz * S);
        sp.scale.setScalar(ks);
        sp.userData.allowFloat = true;
        corePivot.add(sp);
    }
    sparkGeo.dispose();

    // 8. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.padTopY + 0.045 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_fire_starter_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}