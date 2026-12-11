// Asset: artisan_scoop_spoon | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan culinary scoop spoon with true hollow bowl, brass ferrule, thumb medallion, optional scoop mound & rest tray.
// Rig: handheld_showcase | Pivot: bottom-center | Align: auto-bottom | Front: +Z

export const meta = {
    id: 'artisan_scoop_spoon',
    name: 'Artisan Scoop Spoon',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'culinary_utensil', 'tabletop_prop'],
    sceneTags: ['spoon', 'scoop', 'culinary', 'kitchen', 'coffee', 'dessert', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_walnut', options: ['espresso_walnut', 'matcha_ceramic', 'berry_gelato', 'honey_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasScoopContents: { type: 'boolean', group: 'structure', default: true },
        hasRestTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Espresso Walnut Scoop',
            values: { colorway: 'espresso_walnut', accentColor: '', handleLength: 0.24, hasScoopContents: true, hasRestTray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Matcha Scoop',
            values: { colorway: 'matcha_ceramic', accentColor: '', handleLength: 0.18, hasScoopContents: true, hasRestTray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Honey Ladle Scoop',
            values: { colorway: 'honey_brass', accentColor: '', handleLength: 0.32, hasScoopContents: true, hasRestTray: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Berry Gelato',
            values: { colorway: 'berry_gelato', accentColor: '#FF9E2C', handleLength: 0.26, hasScoopContents: true, hasRestTray: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Measuring Scoop',
            values: { colorway: 'espresso_walnut', accentColor: '#D4A24C', handleLength: 0.24, hasScoopContents: false, hasRestTray: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_espresso_mug', 'wooden_spice_jar', 'berry_parfait_cup', 'bakery_pastry_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeRecessedPanel, makeSmoothBlob, makeFaceted, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_walnut', 'matcha_ceramic', 'berry_gelato', 'honey_brass'], 'espresso_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.18, 0.32, 0.24);
    const hasScoopContents = options.hasScoopContents !== undefined ? Boolean(options.hasScoopContents) : true;
    const hasRestTray = options.hasRestTray !== undefined ? Boolean(options.hasRestTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, hasScoopContents, hasRestTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        espresso_walnut: {
            body: '#8B5A32', handle: '#6E4726', hardware: '#D4A24C', tray: '#9C6B3F',
            scoop: '#C99768', glaze: '#4A2B18', garnish: '#FF9E2C', leaf: '#3B8C5A', leather: '#5A3A22', label: '15g'
        },
        matcha_ceramic: {
            body: '#F2EDE2', handle: '#9C6B3F', hardware: '#B8C4D0', tray: '#7A5434',
            scoop: '#6BA34B', glaze: '#FFF6E5', garnish: '#FFD166', leaf: '#2E6F40', leather: '#6B482B', label: '10g'
        },
        berry_gelato: {
            body: '#FFF6E5', handle: '#D97B8C', hardware: '#D4A24C', tray: '#8E613A',
            scoop: '#F48CA0', glaze: '#C93B4B', garnish: '#FF3B6B', leaf: '#429B5B', leather: '#7A3E4A', label: '25g'
        },
        honey_brass: {
            body: '#9C6B3F', handle: '#6E4726', hardware: '#E2B454', tray: '#6E4726',
            scoop: '#F3C14B', glaze: '#E68A1E', garnish: '#FF9E2C', leaf: '#4D9648', leather: '#5A3A22', label: '20g'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_walnut;
    const garnishHex = resolveHex(accentColor, pal.garnish);
    const isCeramic = colorway === 'matcha_ceramic' || colorway === 'berry_gelato';

    const L = strictLayout({
        S,
        handleLen: handleLength * S,
        hasScoopContents,
        hasRestTray,
        rBowl: 0.068 * S,
        bowlStretchZ: 1.16,
        bowlH: 0.056 * S,
        bowlWallT: 0.0085 * S,
        bowlZ: 0.088 * S,
        footH: hasRestTray ? 0.008 * S : 0,
        trayW: 0.185 * S,
        trayH: 0.022 * S,
        trayD: 0.215 * S,
        trayRecess: 0.009 * S,
        baseY: hasRestTray ? (0.008 + 0.022 - 0.009 - 0.002) * S : 0,
        rNeck: 0.015 * S,
        rHandleMid: 0.019 * S,
        rHandleEnd: 0.025 * S,
        rMedallion: 0.019 * S,
        rRing: 0.014 * S,
        rRivet: 0.0048 * S,
        rMound: 0.056 * S
    });

    const matBody = makeMat('mat_spoon_body', isCeramic ? 'primary_surface' : 'wood_natural', {
        color: pal.body,
        roughness: isCeramic ? 0.36 : 0.72,
        metalness: isCeramic ? 0.04 : 0.02,
        microKind: isCeramic ? undefined : 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matHandle = makeMat('mat_spoon_handle', 'wood_natural', {
        color: pal.handle, roughness: 0.74, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_spoon_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_spoon_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matTray = makeMat('mat_spoon_tray', 'wood_natural', {
        color: pal.tray, roughness: 0.76, metalness: 0.02, microKind: 'wood'
    });
    const matScoop = makeMat('mat_spoon_scoop', 'organic_skin', {
        color: pal.scoop, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_spoon_glaze', 'secondary_trim', {
        color: pal.glaze, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matLeaf = makeMat('mat_spoon_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matGarnish = makeMat('mat_spoon_garnish_glow', 'emissive_core', {
        color: garnishHex, roughness: 0.14, metalness: 0.08,
        emissive: garnishHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: garnishHex, dayEmissiveIntensity: 0.18,
        nightEmissive: garnishHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const medallionDecalMat = makeCanvasDecal('decal_spoon_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#3A2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, cx, cy - h * 0.04, w * 0.62);
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.fillText('SCOOP', cx, cy + h * 0.24, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });

    const plaqueDecalMat = makeCanvasDecal('decal_tray_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2E2318';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(w * 0.05, h * 0.10, w * 0.90, h * 0.80);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN SCOOP', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 96, transparent: false, roughness: 0.32, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_walnut;
        const g = rHex(applied.accentColor, p.garnish);
        if (matByName.mat_spoon_body) matByName.mat_spoon_body.color.set(p.body);
        if (matByName.mat_spoon_handle) matByName.mat_spoon_handle.color.set(p.handle);
        if (matByName.mat_spoon_hardware) matByName.mat_spoon_hardware.color.set(p.hardware);
        if (matByName.mat_spoon_tray) matByName.mat_spoon_tray.color.set(p.tray);
        if (matByName.mat_spoon_scoop) matByName.mat_spoon_scoop.color.set(p.scoop);
        if (matByName.mat_spoon_glaze) matByName.mat_spoon_glaze.color.set(p.glaze);
        if (matByName.mat_spoon_leaf) matByName.mat_spoon_leaf.color.set(p.leaf);
        if (matByName.mat_spoon_leather) matByName.mat_spoon_leather.color.set(p.leather);
        if (matByName.mat_spoon_garnish_glow) {
            matByName.mat_spoon_garnish_glow.color.set(g);
            setDayEmissive(matByName.mat_spoon_garnish_glow, g, 0.18);
            setNightEmissive(matByName.mat_spoon_garnish_glow, g, 1.35);
        }
    });

    // 1. Optional Carved Wooden Rest Coaster / Tray
    if (L.hasRestTray) {
        const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayRecess, 0.006 * S, { upAxis: '+y' });
        const trayMesh = makeMesh('scoop_rest_tray', trayGeo, matTray);
        trayMesh.position.set(0, L.footH + L.trayH * 0.5, L.bowlZ);
        animGroup.add(markNamedPart(trayMesh));
        trayGeo.dispose();

        const footGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.015 * S, L.footH * 0.65], [0.012 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
        ], 10);
        const fx = L.trayW * 0.37, fz = L.trayD * 0.37;
        for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
            const foot = makeMesh(`scoop_tray_foot_${idx}`, footGeo, matHardware);
            foot.position.set(sx * fx, 0, L.bowlZ + sz * fz);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.014 * S, 0.008 * S, 0.002 * S, 2, 2.5));
        const plaqueMesh = makeMesh('scoop_tray_plaque', plaqueGeo, matHardware);
        plaqueMesh.position.set(0, L.footH + L.trayH * 0.5, L.bowlZ + L.trayD * 0.5 + 0.002 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();
        mountSurfaceDecal('scoop_tray_plaque_decal', plaqueMesh, plaqueDecalMat, [0.060 * S, 0.010 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // 2. Primary Hollow Scoop Bowl (Watertight Concave Lathe + Oval Stretch)
    const rB = L.rBowl, bH = L.bowlH, wT = L.bowlWallT;
    const bowlGeo = makeLatheProfile([
        [0, 0],
        [rB * 0.46, 0],
        [rB * 0.72, bH * 0.14],
        [rB * 0.94, bH * 0.44],
        [rB, bH * 0.78],
        [rB * 0.98, bH * 0.96],
        [rB * 0.91, bH],
        [rB * 0.84, bH * 0.96],
        [rB * 0.80, bH * 0.72],
        [rB * 0.66, bH * 0.36],
        [rB * 0.38, wT * 1.25],
        [0, wT]
    ], 22, [1.0, 1.0, L.bowlStretchZ]);
    const bowlMesh = makeMesh('scoop_bowl_body', bowlGeo, matBody);
    bowlMesh.position.set(0, L.baseY, L.bowlZ);
    animGroup.add(markNamedPart(bowlMesh));
    bowlGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rB * 0.97, bH * 0.66],
        [rB * 1.045, bH * 0.69],
        [rB * 1.045, bH * 0.83],
        [rB * 0.97, bH * 0.86]
    ], 22, [1.0, 1.0, L.bowlStretchZ]));
    const rimBand = makeMesh('scoop_bowl_rim_band', rimBandGeo, matHardware);
    rimBand.position.set(0, L.baseY, L.bowlZ);
    animGroup.add(rimBand);
    rimBandGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rB * 0.40, 0],
        [rB * 0.56, 0],
        [rB * 0.60, bH * 0.12],
        [rB * 0.44, bH * 0.12]
    ], 18, [1.0, 1.0, L.bowlStretchZ]));
    const footRing = makeMesh('scoop_bowl_foot_ring', footRingGeo, matHardware);
    footRing.position.set(0, L.baseY, L.bowlZ);
    animGroup.add(footRing);
    footRingGeo.dispose();

    // 3. Ergonomic Neck Bridge, Brass Ferrule Collar & Chunky Rivets
    const neckStartZ = L.bowlZ - rB * L.bowlStretchZ * 0.84;
    const ferruleZ = neckStartZ - 0.044 * S;
    const handleEndZ = ferruleZ - L.handleLen;
    const neckStartY = L.baseY + bH * 0.72;
    const ferruleY = L.baseY + bH * 0.98;
    const handleMidZ = ferruleZ - L.handleLen * 0.48;
    const handleMidY = ferruleY + 0.010 * S;
    const pommelY = ferruleY + 0.016 * S;

    const neckPts = [
        [0, neckStartY - 0.004 * S, neckStartZ + 0.012 * S],
        [0, neckStartY + 0.008 * S, neckStartZ - 0.016 * S],
        [0, ferruleY, ferruleZ - 0.010 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, [L.rNeck * 1.18, L.rNeck * 0.92, L.rNeck * 1.06], 10, 10, {
        profile: 'round', aspect: 0.72, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('scoop_neck_bridge', neckGeo, matBody)));
    neckGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rNeck * 1.24, -0.022 * S], [L.rNeck * 1.38, -0.016 * S],
        [L.rNeck * 1.38, 0.016 * S], [L.rNeck * 1.24, 0.022 * S], [0, 0.022 * S]
    ], 14, [1.0, 1.0, 0.76]));
    const ferruleMesh = makeMesh('scoop_neck_ferrule', ferruleGeo, matHardware);
    ferruleMesh.rotation.x = Math.PI * 0.5;
    ferruleMesh.position.set(0, ferruleY, ferruleZ);
    animGroup.add(markNamedPart(ferruleMesh));
    ferruleGeo.dispose();

    const collarRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 1.15, -0.005 * S], [L.rNeck * 1.48, -0.004 * S],
        [L.rNeck * 1.48, 0.004 * S], [L.rNeck * 1.15, 0.005 * S]
    ], 14, [1.0, 1.0, 0.78]));
    const collarRim = makeMesh('scoop_ferrule_collar_rim', collarRimGeo, matHardware);
    collarRim.rotation.x = Math.PI * 0.5;
    collarRim.position.set(0, ferruleY, ferruleZ + 0.016 * S);
    animGroup.add(collarRim);
    collarRimGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`scoop_ferrule_rivet_${i + 1}`, rivetGeo, matHardware);
        riv.position.set(
            Math.cos(ang) * L.rNeck * 1.36,
            ferruleY + Math.sin(ang) * L.rNeck * 1.04,
            ferruleZ - 0.002 * S
        );
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 4. Sculpted Ergonomic Wooden Handle, Grip Ribs & Thumb-Rest Medallion
    const handlePts = [
        [0, ferruleY, ferruleZ + 0.006 * S],
        [0, ferruleY + 0.006 * S, ferruleZ - L.handleLen * 0.28],
        [0, handleMidY, handleMidZ],
        [0, pommelY - 0.002 * S, ferruleZ - L.handleLen * 0.78],
        [0, pommelY, handleEndZ]
    ];
    const handleRadii = [L.rNeck * 1.04, L.rHandleMid * 0.92, L.rHandleMid * 1.05, L.rHandleEnd * 1.04, L.rHandleEnd * 0.88];
    const handleGeo = makeTaperedTube(handlePts, handleRadii, 16, 12, {
        profile: 'round', aspect: 0.68, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('scoop_handle_shaft', handleGeo, matHandle)));
    handleGeo.dispose();

    const ribRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHandleMid * 0.90, -0.003 * S], [L.rHandleMid * 1.10, -0.0025 * S],
        [L.rHandleMid * 1.10, 0.0025 * S], [L.rHandleMid * 0.90, 0.003 * S]
    ], 14, [1.0, 1.0, 0.72]));
    for (let i = 0; i < 3; i++) {
        const frac = 0.24 + i * 0.14;
        const rib = makeMesh(`scoop_handle_grip_rib_${i + 1}`, ribRingGeo, matHardware);
        rib.rotation.x = Math.PI * 0.5;
        rib.position.set(0, ferruleY + 0.005 * S + frac * 0.011 * S, ferruleZ - L.handleLen * frac);
        animGroup.add(rib);
    }
    ribRingGeo.dispose();

    const medallionZ = ferruleZ - L.handleLen * 0.76;
    const medallionY = pommelY + L.rHandleEnd * 0.64;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rMedallion * 1.06, -0.006 * S],
        [L.rMedallion * 1.06, 0.004 * S], [L.rMedallion * 0.94, 0.007 * S], [0, 0.007 * S]
    ], 16));
    const bezelMesh = makeMesh('scoop_thumb_bezel', bezelGeo, matHardware);
    bezelMesh.position.set(0, medallionY, medallionZ);
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();
    const decalDiam = L.rMedallion * 1.72;
    mountSurfaceDecal('scoop_thumb_medallion_decal', bezelMesh, medallionDecalMat, [decalDiam, decalDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 5. Pommel Brass Cap, Hanging Ring & Cozy Leather Lanyard Loop
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [L.rHandleEnd * 0.92, -0.010 * S],
        [L.rHandleEnd * 0.96, 0.008 * S], [L.rHandleEnd * 0.62, 0.018 * S], [0, 0.020 * S]
    ], 14, [1.0, 1.0, 0.72]));
    const pommelMesh = makeMesh('scoop_pommel_cap', pommelGeo, matHardware);
    pommelMesh.rotation.x = -Math.PI * 0.5;
    pommelMesh.position.set(0, pommelY, handleEndZ - 0.004 * S);
    animGroup.add(markNamedPart(pommelMesh));
    pommelGeo.dispose();

    const ringPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([
            Math.cos(a) * L.rRing,
            pommelY + Math.sin(a) * L.rRing * 0.35,
            handleEndZ - 0.024 * S - L.rRing * 0.72 + Math.sin(a) * L.rRing * 0.85
        ]);
    }
    const ringGeo = makeTaperedTube(ringPts, 0.0038 * S, 16, 8, { closed: true, profile: 'round' });
    animGroup.add(makeMesh('scoop_pommel_ring', ringGeo, matHardware));
    ringGeo.dispose();

    const strapPts = [
        [0, pommelY, handleEndZ - 0.036 * S],
        [0.015 * S, pommelY - 0.004 * S, handleEndZ - 0.062 * S],
        [0.012 * S, pommelY - 0.006 * S, handleEndZ - 0.092 * S],
        [0, pommelY - 0.007 * S, handleEndZ - 0.104 * S],
        [-0.012 * S, pommelY - 0.006 * S, handleEndZ - 0.092 * S],
        [-0.015 * S, pommelY - 0.004 * S, handleEndZ - 0.062 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.0042 * S, 16, 6, {
        closed: true, profile: 'strap', widthHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('scoop_leather_lanyard', strapGeo, matLeather)));
    strapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, 0.010 * S, 0.012 * S, 0.0025 * S, 2, 2.5));
    const claspMesh = makeMesh('scoop_lanyard_clasp', claspGeo, matHardware);
    claspMesh.position.set(0, pommelY - 0.002 * S, handleEndZ - 0.044 * S);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    // 6. Optional Generous Scoop Contents, Glossy Glaze Drizzle & Crown Garnish
    if (L.hasScoopContents) {
        const moundY = L.baseY + bH * 0.82;
        const moundGeo = makeSmoothBlob(L.rMound, {
            wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.1,
            scaleX: 0.96, scaleY: 0.76, scaleZ: 1.12, seed: 17
        });
        const moundMesh = makeMesh('scoop_contents_mound', moundGeo, matScoop);
        moundMesh.position.set(0, moundY, L.bowlZ);
        animGroup.add(markNamedPart(moundMesh));
        moundGeo.dispose();

        // Glossy glaze/syrup ribbons draped cleanly across mound crown
        for (let di = 0; di < 3; di++) {
            const zOff = (di - 1) * 0.022 * S;
            const dPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = (k / 6) * 2 - 1;
                const x = u * L.rMound * 0.80;
                const arch = Math.sqrt(Math.max(0.08, 1 - u * u * 0.88));
                const y = moundY + arch * L.rMound * 0.74 - Math.abs(zOff) * 0.25;
                dPts.push([x, y, L.bowlZ + zOff + Math.sin(u * 3.0 + di) * 0.005 * S]);
            }
            const drizzleGeo = makeTaperedTube(dPts, [0.0028 * S, 0.0055 * S, 0.0062 * S, 0.0055 * S, 0.0028 * S], 12, 6, {
                profile: 'ribbon', normalHint: [0, 1, 0], aspect: 0.55
            });
            animGroup.add(makeMesh(`scoop_glaze_drizzle_${di + 1}`, drizzleGeo, matGlaze));
            drizzleGeo.dispose();
        }

        // Tactile roasted beans / crumbles nestled around scoop shoulder
        const bitGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.25, seed: 31 });
        for (let bi = 0; bi < 6; bi++) {
            const ang = (bi / 6) * Math.PI * 2 + 0.35;
            const rad = L.rMound * 0.62;
            const bit = makeMesh(`scoop_topping_bit_${bi + 1}`, bitGeo, matGlaze);
            bit.position.set(
                Math.cos(ang) * rad,
                moundY + L.rMound * 0.44 + (rand() - 0.5) * 0.004 * S,
                L.bowlZ + Math.sin(ang) * rad * 1.12
            );
            bit.rotation.set((rand() - 0.5) * 0.35, ang + rand() * 0.5, (rand() - 0.5) * 0.35);
            animGroup.add(bit);
        }
        bitGeo.dispose();

        // Hero crown garnish (faceted glowing sugar star / berry + twin mint leaves)
        const crownY = moundY + L.rMound * 0.74;
        const crownGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 1)));
        const crownMesh = makeMesh('scoop_crown_garnish', crownGeo, matGarnish);
        crownMesh.position.set(0.004 * S, crownY + 0.006 * S, L.bowlZ + 0.003 * S);
        crownMesh.rotation.set(0.18, 0.42, -0.14);
        animGroup.add(markNamedPart(crownMesh));
        crownGeo.dispose();

        const leafGeo = makeCurvedPatch(0.024 * S, 0.036 * S, 0.0035 * S, 0.25, 0.35, { segX: 5, segY: 6, oval: 0.92 });
        for (const [li, lx, lz, ry, rz] of [
            [1, -0.014, -0.008, -0.65, 0.55],
            [2, 0.018, -0.012, 0.75, -0.48]
        ]) {
            const leaf = makeMesh(`scoop_garnish_leaf_${li}`, leafGeo, matLeaf);
            leaf.position.set(lx * S, crownY + 0.004 * S, L.bowlZ + lz * S);
            leaf.rotation.set(-0.78, ry, rz);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseY + bH * 0.65, L.bowlZ], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, handleMidY, handleMidZ], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_scoop_spoon_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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