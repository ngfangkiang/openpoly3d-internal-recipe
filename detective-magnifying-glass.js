// Asset: detective_magnifying_glass | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl-chibi detective magnifying glass with turned walnut handle, stitched leather wrap,
// beveled brass bezel, biconvex crystal lens, localized UV/amber inspection lamp (core_pivot), and hinged loupe.

export const meta = {
    id: 'detective_magnifying_glass',
    name: 'Detective Magnifying Glass',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'inspect_tool', 'optical_lens'],
    sceneTags: ['magnifying_glass', 'detective', 'mystery', 'lens', 'clue', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'victorian_brass', options: ['victorian_brass', 'noir_silver', 'crimson_curator'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lensRadius: { type: 'number', group: 'proportion', default: 0.105, min: 0.085, max: 0.125, step: 0.01 },
        handleLength: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.22, step: 0.02 },
        hasSecondaryLoupe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Baker Street Brass', values: { colorway: 'victorian_brass', accentColor: '', lensRadius: 0.105, handleLength: 0.18, hasSecondaryLoupe: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Inspector', values: { colorway: 'noir_silver', accentColor: '', lensRadius: 0.085, handleLength: 0.14, hasSecondaryLoupe: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archive Glass', values: { colorway: 'crimson_curator', accentColor: '', lensRadius: 0.125, handleLength: 0.22, hasSecondaryLoupe: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'UV Clue Scanner', values: { colorway: 'noir_silver', accentColor: '#00E5FF', lensRadius: 0.115, handleLength: 0.18, hasSecondaryLoupe: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Clean Frame', values: { colorway: 'victorian_brass', accentColor: '#FF9E2C', lensRadius: 0.095, handleLength: 0.20, hasSecondaryLoupe: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['detective_evidence_tray', 'vintage_pocket_watch', 'brass_fingerprint_kit', 'wax_sealed_case_file'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferPropVfxRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['victorian_brass', 'noir_silver', 'crimson_curator'], 'victorian_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lensRadius = clamp(options.lensRadius, 0.085, 0.125, 0.105);
    const handleLength = clamp(options.handleLength, 0.14, 0.22, 0.18);
    const hasSecondaryLoupe = options.hasSecondaryLoupe !== undefined ? Boolean(options.hasSecondaryLoupe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lensRadius, handleLength, hasSecondaryLoupe, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        victorian_brass: { metal: '#D4A24C', darkMetal: '#3A414A', wood: '#7C4D2B', leather: '#4B2E1B', velvet: '#2E5A46', glass: '#CBEFFF', glow: '#FF9E2C' },
        noir_silver: { metal: '#B8C4D0', darkMetal: '#2E343D', wood: '#52443A', leather: '#2B2D34', velvet: '#2B3E5C', glass: '#D8F3FF', glow: '#00E5FF' },
        crimson_curator: { metal: '#C99646', darkMetal: '#3B2C2A', wood: '#6E3228', leather: '#5A2226', velvet: '#8B2635', glass: '#DDF4FF', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.victorian_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rLensInner = lensRadius * S;
    const rimRadialW = 0.022 * S;
    const rLensOuter = rLensInner + rimRadialW;
    const handleBotY = 0.042 * S;
    const handleLen = handleLength * S;
    const handleTopY = handleBotY + handleLen;
    const ferruleH = 0.056 * S;
    const ferruleTopY = handleTopY + ferruleH;
    const lensCenterY = ferruleTopY + rLensOuter - 0.015 * S;

    const L = strictLayout({
        S,
        rFoot: 0.046 * S,
        rHandleBot: 0.024 * S,
        rHandleMid: 0.028 * S,
        rHandleNeck: 0.021 * S,
        rFerrule: 0.026 * S,
        handleBotY,
        handleLen,
        handleTopY,
        ferruleH,
        ferruleTopY,
        rLensInner,
        rimRadialW,
        rLensOuter,
        bezelHalfD: 0.019 * S,
        lensHalfT: 0.016 * S,
        lensCenterY,
        rLoupe: 0.036 * S,
        rLoupeOuter: 0.048 * S,
        loupeArmLen: 0.044 * S
    });

    const matBrass = makeMat('mat_mag_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_mag_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWood = makeMat('mat_mag_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matLeather = makeMat('mat_mag_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matVelvet = makeMat('mat_mag_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_mag_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matLampCore = makeMat('mat_mag_lamp_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mag_brass) matByName.mat_mag_brass.color.set(p.metal);
        if (matByName.mat_mag_dark_metal) matByName.mat_mag_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_mag_wood) matByName.mat_mag_wood.color.set(p.wood);
        if (matByName.mat_mag_leather) matByName.mat_mag_leather.color.set(p.leather);
        if (matByName.mat_mag_velvet) matByName.mat_mag_velvet.color.set(p.velvet);
        if (matByName.mat_mag_glass) matByName.mat_mag_glass.color.set(p.glass);
        if (matByName.mat_mag_lamp_core) {
            matByName.mat_mag_lamp_core.color.set(g);
            setDayEmissive(matByName.mat_mag_lamp_core, g, 0.28);
            setNightEmissive(matByName.mat_mag_lamp_core, g, 1.45);
        }
    });

    // 1. Weighted Pommel Base & Velvet Cushion Pad
    const padGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.90, 0], [L.rFoot * 0.92, 0.008 * S], [0, 0.008 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('mag_base_pad', padGeo, matVelvet)));
    padGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S], [L.rFoot, 0.006 * S], [L.rFoot * 1.02, 0.015 * S],
        [L.rFoot * 0.86, 0.024 * S], [L.rFoot * 0.64, 0.033 * S],
        [L.rHandleBot * 1.18, 0.038 * S], [L.rHandleBot * 1.14, L.handleBotY + 0.004 * S],
        [0, L.handleBotY + 0.004 * S]
    ], 20), 0.14);
    animGroup.add(markNamedPart(makeMesh('mag_pommel_base', pommelGeo, matBrass)));
    pommelGeo.dispose();

    const bailGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 6, 14);
    const bailMesh = makeMesh('mag_pommel_bail', bailGeo, matDarkMetal);
    bailMesh.position.set(-L.rFoot * 0.88, 0.022 * S, 0);
    bailMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(bailMesh);
    bailGeo.dispose();

    // 2. Turned Ergonomic Walnut Handle & Conformal Leather Grip Wrap
    const evalHandleR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.handleBotY) / L.handleLen));
        const swell = Math.sin(u * Math.PI) * (L.rHandleMid - L.rHandleBot);
        const taper = u * (L.rHandleNeck - L.rHandleBot);
        return L.rHandleBot + swell + taper;
    };

    const handlePts = [[0, L.handleBotY - 0.008 * S]];
    for (let i = 0; i <= 10; i++) {
        const y = L.handleBotY - 0.006 * S + (i / 10) * (L.handleLen + 0.012 * S);
        handlePts.push([evalHandleR(y), y]);
    }
    handlePts.push([0, L.handleTopY + 0.008 * S]);
    const handleGeo = makeLatheProfile(handlePts, 18);
    animGroup.add(markNamedPart(makeMesh('mag_handle_wood', handleGeo, matWood)));
    handleGeo.dispose();

    const wrapY0 = L.handleBotY + L.handleLen * 0.18;
    const wrapY1 = L.handleBotY + L.handleLen * 0.78;
    const wrapGeo = wrapRibbonOnSurface(evalHandleR, wrapY0, wrapY1, {
        turns: 4.5, samples: 48, thickness: 0.0045 * S, width: 0.021 * S, embed: 0.0014 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('mag_handle_leather_wrap', wrapGeo, matLeather)));
    wrapGeo.dispose();

    for (const [tag, ry] of [['bot', wrapY0 - 0.006 * S], ['top', wrapY1 + 0.006 * S]]) {
        const rBase = evalHandleR(ry);
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rBase - 0.002 * S, ry - 0.007 * S], [rBase + 0.0065 * S, ry - 0.005 * S],
            [rBase + 0.0075 * S, ry], [rBase + 0.0065 * S, ry + 0.005 * S],
            [rBase - 0.002 * S, ry + 0.007 * S]
        ], 18), 0.12);
        animGroup.add(makeMesh(`mag_handle_ring_${tag}`, ringGeo, matBrass));
        ringGeo.dispose();
    }

    const studGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
    const rTopRing = evalHandleR(wrapY1 + 0.006 * S) + 0.0065 * S;
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5 + Math.PI * 0.25;
        const stud = makeMesh(`mag_handle_stud_${i + 1}`, studGeo, matDarkMetal);
        stud.position.set(Math.cos(a) * rTopRing, wrapY1 + 0.006 * S, Math.sin(a) * rTopRing);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 3. Sculpted Brass Ferrule, Yoke Saddle & Engraved Medallion
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.handleTopY - 0.008 * S], [L.rHandleNeck * 1.16, L.handleTopY - 0.006 * S],
        [L.rFerrule * 1.10, L.handleTopY + 0.008 * S], [L.rFerrule * 0.94, L.handleTopY + L.ferruleH * 0.48],
        [L.rFerrule * 1.18, L.ferruleTopY - 0.008 * S], [L.rFerrule * 1.06, L.ferruleTopY + 0.010 * S],
        [0, L.ferruleTopY + 0.010 * S]
    ], 18), 0.14);
    animGroup.add(markNamedPart(makeMesh('mag_ferrule_collar', ferruleGeo, matBrass)));
    ferruleGeo.dispose();

    const yokeW = L.rLensOuter * 0.58;
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-yokeW * 0.44, -0.018 * S], [yokeW * 0.44, -0.018 * S],
        [yokeW, 0.026 * S], [yokeW * 0.72, 0.038 * S],
        [0, 0.016 * S], [-yokeW * 0.72, 0.038 * S], [-yokeW, 0.026 * S]
    ], L.bezelHalfD * 2.15, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('mag_yoke_saddle', yokeGeo, matBrass));
    yokeMesh.position.set(0, L.ferruleTopY + 0.002 * S, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, 0.012 * S, 0.004 * S, 2, 2.5), 0.10);
    const plateFront = markNamedPart(makeMesh('mag_ferrule_plate_f', plateGeo, matDarkMetal));
    plateFront.position.set(0, L.handleTopY + L.ferruleH * 0.46, L.rFerrule * 0.94);
    animGroup.add(plateFront);
    const plateBack = makeMesh('mag_ferrule_plate_b', plateGeo, matDarkMetal);
    plateBack.position.set(0, L.handleTopY + L.ferruleH * 0.46, -L.rFerrule * 0.94);
    animGroup.add(plateBack);
    plateGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_mag_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('221B', w * 0.5, h * 0.44, w * 0.68);
        ctx2d.font = 'bold 28px Georgia, serif';
        ctx2d.fillText('OPTICS', w * 0.5, h * 0.68, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.34 });
    mountSurfaceDecal('mag_ferrule_decal', plateFront, badgeMat, [0.024 * S, 0.024 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Localized Forensic Inspection Lamp (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ferruleTopY + 0.004 * S, L.bezelHalfD + 0.006 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 25] }
    }));
    const lampOffset = makeOffsetGroup(corePivot, 'lamp_aim_offset', { rot: [-0.38, 0, 0] });

    const lampHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.010 * S], [0.010 * S, -0.010 * S], [0.014 * S, 0.004 * S],
        [0.016 * S, 0.016 * S], [0.012 * S, 0.016 * S], [0.009 * S, 0.002 * S], [0, 0.002 * S]
    ], 14), 0.12);
    const lampHood = makeMesh('mag_lamp_housing', lampHoodGeo, matDarkMetal);
    lampHood.rotation.x = Math.PI * 0.5;
    lampOffset.add(lampHood);
    lampHoodGeo.dispose();

    const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.0105 * S, 1));
    const lampBulb = makeMesh('mag_lamp_bulb', bulbGeo, matLampCore, false);
    lampBulb.position.set(0, 0, 0.009 * S);
    lampOffset.add(lampBulb);
    bulbGeo.dispose();

    const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.5), 0.10);
    const switchMesh = makeMesh('mag_lamp_switch', switchGeo, matDarkMetal);
    switchMesh.position.set(-L.rFerrule * 1.12, L.handleTopY + L.ferruleH * 0.52, 0);
    animGroup.add(switchMesh);
    switchGeo.dispose();

    // 5. Main Chunky Optical Bezel, Retaining Ring, Gasket & Biconvex Crystal Lens
    const bD = L.bezelHalfD;
    const bBv = 0.005 * S;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLensOuter - bBv, -bD], [L.rLensOuter, -bD + bBv],
        [L.rLensOuter, bD - bBv], [L.rLensOuter - bBv, bD],
        [L.rLensInner + bBv, bD], [L.rLensInner, bD - bBv],
        [L.rLensInner, -bD + bBv], [L.rLensInner + bBv, -bD],
        [L.rLensOuter - bBv, -bD]
    ], 32), 0.14);
    const bezelMesh = markNamedPart(makeMesh('mag_bezel_main', bezelGeo, matBrass));
    bezelMesh.position.set(0, L.lensCenterY, 0);
    bezelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const rRetIn = L.rLensInner - 0.004 * S;
    const rRetOut = L.rLensInner + 0.004 * S;
    const retD = bD - 0.005 * S;
    const retGeo = makeLatheProfile([
        [rRetOut, -retD], [rRetOut, retD], [rRetIn, retD], [rRetIn, -retD], [rRetOut, -retD]
    ], 32);
    const retMesh = makeMesh('mag_bezel_inner_ring', retGeo, matDarkMetal);
    retMesh.position.set(0, L.lensCenterY, 0);
    retMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(retMesh);
    retGeo.dispose();

    const gasketGeo = new THREE.TorusGeometry(L.rLensInner - 0.002 * S, 0.0032 * S, 6, 28);
    const gasketMesh = makeMesh('mag_lens_gasket', gasketGeo, matVelvet);
    gasketMesh.position.set(0, L.lensCenterY, 0);
    animGroup.add(gasketMesh);
    gasketGeo.dispose();

    const rGlass = L.rLensInner + 0.002 * S;
    const tG = L.lensHalfT;
    const lensGeo = makeLatheProfile([
        [0, -tG], [rGlass * 0.35, -tG * 0.92], [rGlass * 0.68, -tG * 0.70], [rGlass * 0.92, -tG * 0.34],
        [rGlass, 0],
        [rGlass * 0.92, tG * 0.34], [rGlass * 0.68, tG * 0.70], [rGlass * 0.35, tG * 0.92], [0, tG]
    ], 28);
    const lensMesh = markNamedPart(makeMesh('mag_lens_glass', lensGeo, matGlass, false));
    lensMesh.position.set(0, L.lensCenterY, 0);
    lensMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.015 * S, -0.006 * S], [0.018 * S, 0.004 * S],
        [0.011 * S, 0.016 * S], [0.014 * S, 0.022 * S], [0, 0.026 * S]
    ], 14), 0.14);
    const crownMesh = markNamedPart(makeMesh('mag_bezel_crown_finial', crownGeo, matBrass));
    crownMesh.position.set(0, L.lensCenterY + L.rLensOuter - 0.004 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const rimRivGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
    const rRimMid = (L.rLensInner + L.rLensOuter) * 0.5;
    const rivAngles = [40, 140, 220, 320];
    for (let i = 0; i < rivAngles.length; i++) {
        const rad = (rivAngles[i] * Math.PI) / 180;
        const rx = Math.sin(rad) * rRimMid;
        const ry = L.lensCenterY + Math.cos(rad) * rRimMid;
        for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
            const riv = makeMesh(`mag_bezel_rivet_${i + 1}_${sideTag}`, rimRivGeo, matDarkMetal);
            riv.position.set(rx, ry, sz * (bD + 0.001 * S));
            animGroup.add(riv);
        }
    }
    rimRivGeo.dispose();

    // 6. Optional Hinged Secondary Jeweler's Loupe (loupe_pivot)
    if (hasSecondaryLoupe) {
        const hingePos = [L.rLensOuter - 0.004 * S, L.lensCenterY - 0.022 * S, 0];
        const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.015 * S], [0.010 * S, -0.015 * S], [0.012 * S, -0.011 * S],
            [0.012 * S, 0.011 * S], [0.010 * S, 0.015 * S], [0, 0.015 * S]
        ], 12), 0.12);
        const barrelMesh = makeMesh('mag_loupe_hinge_barrel', barrelGeo, matDarkMetal);
        barrelMesh.position.set(hingePos[0] - 0.004 * S, hingePos[1], hingePos[2]);
        barrelMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(barrelMesh);
        barrelGeo.dispose();

        const loupePivot = markNamedPart(mountPivotAtLocal('loupe_pivot', animGroup, hingePos, {
            role: 'hinge_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-105, 25] }
        }));
        const loupeOffset = makeOffsetGroup(loupePivot, 'loupe_swing_offset', { rot: [0, 0, -0.24] });

        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.006 * S, -0.008 * S], [L.loupeArmLen + 0.008 * S, -0.006 * S],
            [L.loupeArmLen + 0.008 * S, 0.006 * S], [-0.006 * S, 0.008 * S]
        ], 0.012 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
        loupeOffset.add(makeMesh('mag_loupe_arm', armGeo, matBrass));
        armGeo.dispose();

        const lCx = L.loupeArmLen + L.rLoupe;
        const lD = 0.011 * S;
        const lBv = 0.003 * S;
        const loupeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rLoupeOuter - lBv, -lD], [L.rLoupeOuter, -lD + lBv],
            [L.rLoupeOuter, lD - lBv], [L.rLoupeOuter - lBv, lD],
            [L.rLoupe + lBv, lD], [L.rLoupe, lD - lBv],
            [L.rLoupe, -lD + lBv], [L.rLoupe + lBv, -lD],
            [L.rLoupeOuter - lBv, -lD]
        ], 22), 0.14);
        const loupeRim = markNamedPart(makeMesh('mag_loupe_bezel', loupeRimGeo, matBrass));
        loupeRim.position.set(lCx, 0, 0);
        loupeRim.rotation.x = Math.PI * 0.5;
        loupeOffset.add(loupeRim);
        loupeRimGeo.dispose();

        const lTg = 0.0085 * S;
        const lRg = L.rLoupe + 0.0015 * S;
        const loupeGlassGeo = makeLatheProfile([
            [0, -lTg], [lRg * 0.5, -lTg * 0.80], [lRg, 0], [lRg * 0.5, lTg * 0.80], [0, lTg]
        ], 20);
        const loupeGlass = makeMesh('mag_loupe_glass', loupeGlassGeo, matGlass, false);
        loupeGlass.position.set(lCx, 0, 0);
        loupeGlass.rotation.x = Math.PI * 0.5;
        loupeOffset.add(loupeGlass);
        loupeGlassGeo.dispose();

        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.5), 0.10);
        const tabMesh = makeMesh('mag_loupe_tab', tabGeo, matDarkMetal);
        tabMesh.position.set(lCx + L.rLoupeOuter + 0.002 * S, 0, 0);
        loupeOffset.add(tabMesh);
        tabGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.lensCenterY * 0.56, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.handleBotY + L.handleLen * 0.5, 0], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_magnifying_glass_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}