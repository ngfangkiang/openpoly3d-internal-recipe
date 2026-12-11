// Asset: detective_hand_glass | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Upright brass detective magnifying glass with turned wood handle, velvet plinth, and folding loupe.
export const meta = {
    id: 'detective_hand_glass',
    name: 'Brass Detective Hand Glass',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'detective_tool', 'inspect_lens'],
    sceneTags: ['hand_glass', 'magnifying_glass', 'loupe', 'detective', 'mystery', 'brass', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'noir_silver', 'antique_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensRadius: { type: 'number', group: 'proportion', default: 0.105, min: 0.085, max: 0.125, step: 0.008 },
        handleLength: { type: 'number', group: 'proportion', default: 0.19, min: 0.15, max: 0.23, step: 0.02 },
        hasFoldingLoupe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Baker Street Brass', values: { colorway: 'victorian_brass', accentColor: '', lensRadius: 0.105, handleLength: 0.19, hasFoldingLoupe: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Field Loupe', values: { colorway: 'noir_silver', accentColor: '', lensRadius: 0.085, handleLength: 0.15, hasFoldingLoupe: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Curator Grand Glass', values: { colorway: 'antique_copper', accentColor: '', lensRadius: 0.122, handleLength: 0.23, hasFoldingLoupe: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Clue Lamp', values: { colorway: 'victorian_brass', accentColor: '#FF9E2C', lensRadius: 0.110, handleLength: 0.20, hasFoldingLoupe: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Noir Sleuth Glass', values: { colorway: 'noir_silver', accentColor: '#00E5FF', lensRadius: 0.118, handleLength: 0.17, hasFoldingLoupe: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['detective_evidence_tray', 'vintage_brass_pocket_watch', 'case_file_dossier', 'noir_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'noir_silver', 'antique_copper'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensRadius = clamp(options.lensRadius, 0.085, 0.125, 0.105);
    const handleLength = clamp(options.handleLength, 0.15, 0.23, 0.19);
    const hasFoldingLoupe = options.hasFoldingLoupe !== undefined ? Boolean(options.hasFoldingLoupe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lensRadius, handleLength, hasFoldingLoupe, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags });

    const PALETTES = {
        victorian_brass: { metal: '#D4A24C', iron: '#3A414A', wood: '#6E4726', velvet: '#6B2430', glow: '#FF9E2C', plate: '#2B211A' },
        noir_silver: { metal: '#B8C4D0', iron: '#2C333D', wood: '#3A2E2A', velvet: '#233A59', glow: '#00E5FF', plate: '#1E242D' },
        antique_copper: { metal: '#C67A4B', iron: '#433834', wood: '#8C5832', velvet: '#2B5942', glow: '#FFB84D', plate: '#2D201A' }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.030 * S;
    const handleBaseY = plinthH + 0.012 * S;
    const handleLen = handleLength * S;
    const neckH = 0.042 * S;
    const rLens = lensRadius * S;
    const bezelThick = 0.019 * S;
    const lensCenterY = handleBaseY + handleLen + neckH + rLens + bezelThick * 0.35;

    const L = strictLayout({
        S,
        plinthW: 0.168 * S,
        plinthH,
        plinthD: 0.124 * S,
        rCup: 0.036 * S,
        handleBaseY,
        handleLen,
        rHandle: 0.022 * S,
        neckH,
        rLens,
        bezelThick,
        bezelD: 0.030 * S,
        lensBulge: 0.010 * S,
        lensCenterY,
        rLoupe: rLens * 0.38,
        loupeBezelThick: 0.011 * S
    });

    const matMetal = makeMat('mat_hg_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_hg_iron', 'secondary_trim', { color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78 });
    const matWood = makeMat('mat_hg_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood' });
    const matVelvet = makeMat('mat_hg_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_hg_glass', 'glass_clear', { color: '#D8F3FF', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_hg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hg_metal) matByName.mat_hg_metal.color.set(p.metal);
        if (matByName.mat_hg_iron) matByName.mat_hg_iron.color.set(p.iron);
        if (matByName.mat_hg_wood) matByName.mat_hg_wood.color.set(p.wood);
        if (matByName.mat_hg_velvet) matByName.mat_hg_velvet.color.set(p.velvet);
        if (matByName.mat_hg_glow) {
            matByName.mat_hg_glow.color.set(g);
            setDayEmissive(matByName.mat_hg_glow, g, 0.25);
            setNightEmissive(matByName.mat_hg_glow, g, 1.55);
        }
    });

    // 1. Sculpted Walnut & Velvet Display Plinth (Flat-bottomed at y = 0)
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, 2.45));
    const plinthMesh = markNamedPart(makeMesh('hg_plinth_base', plinthGeo, matWood));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const velvetGeo = makeRoundedBox(L.plinthW * 0.84, 0.009 * S, L.plinthD * 0.78, 0.004 * S, 2, 2.4);
    const velvetMesh = markNamedPart(makeMesh('hg_plinth_velvet_pad', velvetGeo, matVelvet));
    velvetMesh.position.set(0, L.plinthH + 0.002 * S, 0);
    animGroup.add(velvetMesh);
    velvetGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.015 * S, 0.006 * S], [0.010 * S, 0.012 * S], [0, 0.012 * S]
    ], 10));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`hg_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.002 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.004 * S],
        [L.rCup * 1.18, L.plinthH - 0.004 * S],
        [L.rCup * 1.12, L.plinthH + 0.008 * S],
        [L.rCup * 0.86, L.plinthH + 0.018 * S],
        [L.rCup * 0.96, L.plinthH + 0.032 * S],
        [L.rCup * 0.78, L.plinthH + 0.036 * S],
        [0, L.plinthH + 0.024 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('hg_plinth_cradle_cup', cupGeo, matMetal)));
    cupGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.018 * S, 0.009 * S, 0.0025 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('hg_plinth_plaque', plaqueGeo, matMetal));
    plaqueMesh.position.set(0, L.plinthH * 0.50, L.plinthD * 0.5 + 0.001 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const plaqueDecalMat = makeCanvasDecal('mat_hg_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plate;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('221B · 4X OPTIC', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('hg_plaque_label', plaqueMesh, plaqueDecalMat, [0.074 * S, 0.014 * S], { face: '+z', surfaceOffset: 0.004 * S, parent: animGroup });

    // 2. Turned Mahogany Handle, Spiral Wrap & Brass Ferrules
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.handleBaseY - 0.006 * S],
        [L.rHandle * 1.18, L.handleBaseY - 0.004 * S],
        [L.rHandle * 1.32, L.handleBaseY + 0.012 * S],
        [L.rHandle * 1.05, L.handleBaseY + 0.028 * S],
        [L.rHandle * 1.16, L.handleBaseY + 0.034 * S],
        [L.rHandle * 0.96, L.handleBaseY + 0.042 * S],
        [0, L.handleBaseY + 0.042 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('hg_handle_pommel', pommelGeo, matMetal)));
    pommelGeo.dispose();

    const hY0 = L.handleBaseY + 0.032 * S;
    const hY1 = L.handleBaseY + L.handleLen - 0.022 * S;
    const evalHandleR = (y) => {
        const t = Math.max(0, Math.min(1, (y - hY0) / Math.max(0.01, hY1 - hY0)));
        return L.rHandle * (0.92 + 0.24 * Math.sin(t * Math.PI) - 0.08 * Math.cos(t * Math.PI * 2));
    };
    const handlePairs = [[0, hY0]];
    for (let i = 0; i <= 10; i++) {
        const y = hY0 + (i / 10) * (hY1 - hY0);
        handlePairs.push([evalHandleR(y), y]);
    }
    handlePairs.push([0, hY1]);
    const handleGeo = makeLatheProfile(handlePairs, 18);
    animGroup.add(markNamedPart(makeMesh('hg_handle_wood', handleGeo, matWood)));
    handleGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y) => evalHandleR(y), hY0 + (hY1 - hY0) * 0.22, hY0 + (hY1 - hY0) * 0.78, {
        turns: 3.5, samples: 44, thickness: 0.0038 * S, width: 0.015 * S, embed: 0.0012 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('hg_handle_grip_wrap', wrapGeo, matVelvet)));
    wrapGeo.dispose();

    const ferruleY0 = hY1 - 0.010 * S;
    const ferruleY1 = L.handleBaseY + L.handleLen + 0.012 * S;
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, ferruleY0],
        [L.rHandle * 1.12, ferruleY0],
        [L.rHandle * 1.24, ferruleY0 + 0.010 * S],
        [L.rHandle * 0.94, ferruleY0 + 0.022 * S],
        [L.rHandle * 1.18, ferruleY1 - 0.006 * S],
        [L.rHandle * 0.98, ferruleY1],
        [0, ferruleY1]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('hg_upper_ferrule', ferruleGeo, matMetal)));
    ferruleGeo.dispose();

    const lanyardRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 14);
    const lanyardRing = makeMesh('hg_pommel_lanyard_ring', lanyardRingGeo, matMetal);
    lanyardRing.position.set(0, L.handleBaseY + 0.020 * S, -(L.rHandle * 1.26));
    lanyardRing.rotation.y = Math.PI * 0.5;
    animGroup.add(lanyardRing);
    lanyardRingGeo.dispose();

    // 3. Sculpted Neck Bolster & Yoke Bridging into Lens Bezel
    const neckY = L.handleBaseY + L.handleLen + L.neckH * 0.45;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -0.026 * S], [0.022 * S, -0.026 * S],
        [0.036 * S, 0.012 * S], [0.044 * S, 0.036 * S],
        [0.018 * S, 0.026 * S], [-0.018 * S, 0.026 * S],
        [-0.044 * S, 0.036 * S], [-0.036 * S, 0.012 * S]
    ], L.bezelD * 0.92, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.12);
    const yokeMesh = markNamedPart(makeMesh('hg_neck_yoke', yokeGeo, matMetal));
    yokeMesh.position.set(0, neckY, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.004 * S], [0.018 * S, -0.004 * S], [0.020 * S, 0.002 * S], [0.017 * S, 0.005 * S], [0, 0.005 * S]
    ], 16));
    const medallionMesh = markNamedPart(makeMesh('hg_back_medallion', medallionGeo, matIron));
    medallionMesh.rotation.x = -Math.PI * 0.5;
    medallionMesh.position.set(0, neckY - 0.002 * S, -(L.bezelD * 0.48));
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const dialDecalMat = makeCanvasDecal('mat_hg_back_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plate;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 64px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('4X', w * 0.5, h * 0.53, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });
    mountSurfaceDecal('hg_medallion_dial', medallionMesh, dialDecalMat, [0.028 * S, 0.028 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0038 * S, parent: animGroup });

    // 4. Primary Stepped Brass Lens Bezel, Retainer Ring & Convex Crystal Lens
    const rBezelIn = L.rLens - 0.003 * S;
    const rBezelOut = L.rLens + L.bezelThick;
    const hz = L.bezelD * 0.5;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBezelIn, -hz * 0.72],
        [rBezelIn + 0.005 * S, -hz],
        [rBezelOut - 0.005 * S, -hz],
        [rBezelOut, -hz * 0.52],
        [rBezelOut + 0.003 * S, 0],
        [rBezelOut, hz * 0.52],
        [rBezelOut - 0.005 * S, hz],
        [rBezelIn + 0.005 * S, hz],
        [rBezelIn, hz * 0.72],
        [rBezelIn, -hz * 0.72]
    ], 28), 0.14);
    const bezelMesh = markNamedPart(makeMesh('hg_lens_bezel', bezelGeo, matMetal));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const rRetIn = L.rLens - 0.008 * S;
    const rRetOut = L.rLens - 0.001 * S;
    const retHz = hz * 0.62;
    const retainerGeo = makeLatheProfile([
        [rRetIn, -retHz], [rRetOut, -retHz], [rRetOut, retHz], [rRetIn, retHz], [rRetIn, -retHz]
    ], 24);
    const retainerMesh = markNamedPart(makeMesh('hg_lens_retainer', retainerGeo, matIron));
    retainerMesh.rotation.x = Math.PI * 0.5;
    retainerMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(retainerMesh);
    retainerGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, -L.lensBulge],
        [L.rLens * 0.55, -L.lensBulge * 0.78],
        [L.rLens * 0.90, -L.lensBulge * 0.32],
        [L.rLens, 0],
        [L.rLens * 0.90, L.lensBulge * 0.32],
        [L.rLens * 0.55, L.lensBulge * 0.78],
        [0, L.lensBulge]
    ], 24);
    const lensMesh = markNamedPart(makeMesh('hg_convex_lens', lensGeo, matGlass, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Top-left asymmetric brass sighting crest & perimeter rivets on both +Z and -Z faces
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.018 * S, -0.008 * S], [0.018 * S, -0.008 * S],
        [0.012 * S, 0.016 * S], [0, 0.022 * S], [-0.012 * S, 0.016 * S]
    ], L.bezelD * 0.78, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
    const crestMesh = markNamedPart(makeMesh('hg_bezel_crown_crest', crestGeo, matMetal));
    const crestAng = Math.PI * 0.62;
    crestMesh.position.set(Math.cos(crestAng) * (rBezelOut + 0.004 * S), L.lensCenterY + Math.sin(crestAng) * (rBezelOut + 0.004 * S), 0);
    crestMesh.rotation.z = crestAng - Math.PI * 0.5;
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const screwGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    const rScrew = L.rLens + L.bezelThick * 0.52;
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        for (const sz of [-1, 1]) {
            const sc = makeMesh(`hg_bezel_screw_${i + 1}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matIron);
            sc.position.set(Math.cos(a) * rScrew, L.lensCenterY + Math.sin(a) * rScrew, sz * (hz + 0.001 * S));
            animGroup.add(sc);
        }
    }
    screwGeo.dispose();

    // Localized Inspection Micro-Lamp Core (under core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lensCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['z']
    }));
    const lampPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.4));
    const lampBulbGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const ang = -Math.PI * 0.5 + sx * 0.58;
        const rPod = rBezelOut + 0.002 * S;
        const pod = makeMesh(`hg_lamp_housing_${sx > 0 ? 'l' : 'r'}`, lampPodGeo, matIron);
        pod.position.set(Math.cos(ang) * rPod, Math.sin(ang) * rPod, 0);
        pod.rotation.z = ang + Math.PI * 0.5;
        corePivot.add(pod);

        const bulb = makeMesh(`hg_lamp_bulb_${sx > 0 ? 'l' : 'r'}`, lampBulbGeo, matGlow, false);
        bulb.position.set(Math.cos(ang) * (rBezelIn - 0.002 * S), Math.sin(ang) * (rBezelIn - 0.002 * S), 0);
        corePivot.add(bulb);
    }
    lampPodGeo.dispose();
    lampBulbGeo.dispose();

    // 5. Optional Articulated Swing-Out Jeweler's Loupe (Structure Knob)
    if (hasFoldingLoupe) {
        const hingeAng = 0.42;
        const hingeX = Math.cos(hingeAng) * (rBezelOut + 0.008 * S);
        const hingeY = L.lensCenterY + Math.sin(hingeAng) * (rBezelOut + 0.008 * S);

        const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [0.011 * S, -0.014 * S], [0.013 * S, -0.008 * S],
            [0.013 * S, 0.008 * S], [0.011 * S, 0.014 * S], [0, 0.014 * S]
        ], 12));
        const knuckleMesh = markNamedPart(makeMesh('hg_loupe_hinge_knuckle', knuckleGeo, matMetal));
        knuckleMesh.rotation.x = Math.PI * 0.5;
        knuckleMesh.position.set(hingeX, hingeY, 0);
        animGroup.add(knuckleMesh);
        knuckleGeo.dispose();

        const loupePivot = markNamedPart(mountPivotAtLocal('loupe_pivot', animGroup, [hingeX, hingeY, 0], {
            role: 'hinge_flap', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-110, 15] }
        }));
        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_offset', { rot: [0, 0, -0.26] });

        const armLen = L.rLoupe + 0.032 * S;
        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.008 * S, -0.009 * S], [armLen * 0.72, -0.007 * S],
            [armLen * 0.72, 0.007 * S], [-0.008 * S, 0.009 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));
        const armMesh = makeMesh('hg_loupe_arm', armGeo, matMetal);
        armMesh.position.set(0, 0, 0.008 * S);
        loupeOffset.add(armMesh);
        armGeo.dispose();

        const rLIn = L.rLoupe - 0.002 * S;
        const rLOut = L.rLoupe + L.loupeBezelThick;
        const lHz = 0.010 * S;
        const loupeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rLIn, -lHz], [rLOut - 0.003 * S, -lHz], [rLOut, 0],
            [rLOut - 0.003 * S, lHz], [rLIn, lHz], [rLIn, -lHz]
        ], 20));
        const loupeBezel = markNamedPart(makeMesh('hg_loupe_bezel', loupeBezelGeo, matMetal));
        loupeBezel.rotation.x = Math.PI * 0.5;
        loupeBezel.position.set(armLen, 0, 0.008 * S);
        loupeOffset.add(loupeBezel);
        loupeBezelGeo.dispose();

        const loupeLensGeo = makeLatheProfile([
            [0, -0.006 * S], [L.rLoupe * 0.7, -0.004 * S], [L.rLoupe, 0],
            [L.rLoupe * 0.7, 0.004 * S], [0, 0.006 * S]
        ], 18);
        const loupeLens = makeMesh('hg_loupe_lens', loupeLensGeo, matGlass, false);
        loupeLens.rotation.x = Math.PI * 0.5;
        loupeLens.position.set(armLen, 0, 0.008 * S);
        loupeOffset.add(loupeLens);
        loupeLensGeo.dispose();

        const thumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.012 * S], [0.009 * S, 0.012 * S], [0.010 * S, 0.020 * S], [0.006 * S, 0.023 * S], [0, 0.023 * S]
        ], 10));
        const thumbScrew = makeMesh('hg_loupe_thumbscrew', thumbGeo, matIron);
        thumbScrew.rotation.x = Math.PI * 0.5;
        loupeOffset.add(thumbScrew);
        thumbGeo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.lensCenterY * 0.58, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.handleBaseY + L.handleLen * 0.5, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_hand_glass_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(plinthMesh, { name: 'col_hand_glass_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}