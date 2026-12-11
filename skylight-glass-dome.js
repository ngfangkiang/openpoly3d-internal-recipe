// Asset: skylight_glass_dome | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular roof skylight glass dome with meridian ribs, recessed lightwell & hinged crown oculus vent.

export const meta = {
    id: 'skylight_glass_dome',
    name: 'Skylight Glass Dome',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'roof', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_vent', 'skylight_roof'],
    sceneTags: ['skylight', 'glass', 'dome', 'roof', 'modular', 'architecture', 'atrium'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'atrium_brass', options: ['atrium_brass', 'modern_slate', 'botanical_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.16, step: 0.08 },
        ribCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 12, step: 2 },
        hasCornerFinials: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Atrium Brass Dome', values: { colorway: 'atrium_brass', accentColor: '', domeHeight: 0.92, ribCount: 8, hasCornerFinials: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Profile Skylight', values: { colorway: 'modern_slate', accentColor: '', domeHeight: 0.68, ribCount: 6, hasCornerFinials: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Grand Cathedral Cupola', values: { colorway: 'atrium_brass', accentColor: '', domeHeight: 1.16, ribCount: 12, hasCornerFinials: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Illuminated Atrium', values: { colorway: 'modern_slate', accentColor: '#00E5FF', domeHeight: 0.92, ribCount: 8, hasCornerFinials: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Botanical Conservatory', values: { colorway: 'botanical_sage', accentColor: '#FF9E2C', domeHeight: 1.08, ribCount: 10, hasCornerFinials: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['modular_roof_parapet', 'modular_glass_curtain_wall', 'modular_atrium_balcony', 'modular_solar_roof_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['atrium_brass', 'modern_slate', 'botanical_sage'], 'atrium_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeight = clamp(options.domeHeight, 0.68, 1.16, 0.92);
    const ribCount = clampInt(options.ribCount, 6, 12, 8);
    const hasCornerFinials = options.hasCornerFinials !== undefined ? Boolean(options.hasCornerFinials) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, domeHeight, ribCount, hasCornerFinials, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        atrium_brass: { stone: '#C8C2B8', trim: '#8F877A', frame: '#444C56', brass: '#D4A24C', glass: '#9CE0F8', glow: '#FF9E2C', plaque: '#2D343E' },
        modern_slate: { stone: '#7C8591', trim: '#525964', frame: '#2E343E', brass: '#B8C4D0', glass: '#8FD3F4', glow: '#00E5FF', plaque: '#222831' },
        botanical_sage: { stone: '#B9C0B5', trim: '#7A8778', frame: '#2E5442', brass: '#CFA45A', glass: '#A7E8DC', glow: '#FF9E2C', plaque: '#253D31' }
    };
    const pal = PALETTES[colorway] || PALETTES.atrium_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileSize: 2.0,
        apronW: 0.28,
        wellSpan: 1.44,
        baseSlabH: 0.16,
        curbTopY: 0.30,
        domeBaseY: 0.34,
        domeRise: domeHeight,
        rCurbOuter: 0.85,
        rCurbInner: 0.71,
        rDomeBase: 0.78,
        rOculus: 0.24,
        oculusBaseY: 0.34 + domeHeight * 0.82,
        oculusRingH: 0.068,
        cupolaH: 0.145,
        ribTotal: ribCount
    });

    const matStone = makeMat('mat_sky_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.curbTopY]
    });
    const matTrim = makeMat('mat_sky_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.04,
        aoYRange: [0, L.curbTopY]
    });
    const matFrame = makeMat('mat_sky_frame', 'primary_surface', {
        color: pal.frame,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86,
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_sky_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_sky_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.16,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer',
        renderOrder: 6
    });
    const matEmissive = makeMat('mat_sky_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('decal_skylight_spec', (ctx, w, h) => {
        ctx.fillStyle = pal.plaque;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATRIUM DOME', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('MOD-2M · SK01', w * 0.5, h * 0.68, w - 48);
    }, {
        width: 512,
        height: 256,
        roughness: 0.36,
        metalness: 0.32,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.atrium_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sky_stone) matByName.mat_sky_stone.color.set(p.stone);
        if (matByName.mat_sky_trim) matByName.mat_sky_trim.color.set(p.trim);
        if (matByName.mat_sky_frame) matByName.mat_sky_frame.color.set(p.frame);
        if (matByName.mat_sky_brass) matByName.mat_sky_brass.color.set(p.brass);
        if (matByName.mat_sky_glass) matByName.mat_sky_glass.color.set(p.glass);
        if (matByName.mat_sky_glow) {
            matByName.mat_sky_glow.color.set(g);
            setDayEmissive(matByName.mat_sky_glow, g, 0.22);
            setNightEmissive(matByName.mat_sky_glow, g, 1.5);
        }
    });

    // ---- 1. Modular 2.000m Roof Deck Aprons & Recessed Lightwell ----
    const deckGroup = makeGroup('roof_deck_group');
    animGroup.add(deckGroup);

    const apronNSGeo = makeRoundedBox(L.tileSize, L.baseSlabH, L.apronW, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const apronEWGeo = makeRoundedBox(L.apronW, L.baseSlabH, L.wellSpan, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });

    const apronNorth = markNamedPart(makeMesh('deck_apron_n', apronNSGeo, matStone));
    apronNorth.position.set(0, L.baseSlabH * 0.5, -(L.tileSize * 0.5 - L.apronW * 0.5));
    const apronSouth = markNamedPart(makeMesh('deck_apron_s', apronNSGeo, matStone));
    apronSouth.position.set(0, L.baseSlabH * 0.5, L.tileSize * 0.5 - L.apronW * 0.5);
    const apronEast = markNamedPart(makeMesh('deck_apron_e', apronEWGeo, matStone));
    apronEast.position.set(L.tileSize * 0.5 - L.apronW * 0.5, L.baseSlabH * 0.5, 0);
    const apronWest = markNamedPart(makeMesh('deck_apron_w', apronEWGeo, matStone));
    apronWest.position.set(-(L.tileSize * 0.5 - L.apronW * 0.5), L.baseSlabH * 0.5, 0);
    deckGroup.add(apronNorth, apronSouth, apronEast, apronWest);
    apronNSGeo.dispose();
    apronEWGeo.dispose();

    // Recessed corner triangular/chamfer gussets bridging square lightwell to circular drum curb
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.baseSlabH + 0.024, 0.28, 0.014, 1, 2.5));
    const cornerSigns = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < cornerSigns.length; i++) {
        const [sx, sz] = cornerSigns[i];
        const gusset = makeMesh(`deck_corner_gusset_${i + 1}`, gussetGeo, matTrim);
        gusset.position.set(sx * 0.66, (L.baseSlabH + 0.024) * 0.5, sz * 0.66);
        gusset.rotation.y = Math.PI * 0.25;
        deckGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Stepped hollow circular drum curb (watertight closed wall loop)
    const drumSegs = lodSeg(32, 20);
    const drumCurbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCurbInner, 0.008],
        [L.rCurbOuter + 0.025, 0.008],
        [L.rCurbOuter + 0.025, 0.165],
        [L.rCurbOuter, 0.175],
        [L.rCurbOuter, L.curbTopY - 0.025],
        [L.rCurbOuter + 0.018, L.curbTopY - 0.018],
        [L.rCurbOuter + 0.018, L.curbTopY],
        [L.rCurbInner, L.curbTopY],
        [L.rCurbInner, 0.24],
        [L.rCurbInner - 0.022, 0.22],
        [L.rCurbInner - 0.022, 0.008],
        [L.rCurbInner, 0.008]
    ], drumSegs));
    const drumCurb = markNamedPart(makeMesh('dome_drum_curb', drumCurbGeo, matTrim));
    deckGroup.add(drumCurb);
    drumCurbGeo.dispose();

    // Metallic base flashing collar seated on top of drum curb
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCurbInner + 0.012, L.curbTopY - 0.01],
        [L.rCurbOuter - 0.015, L.curbTopY - 0.01],
        [L.rCurbOuter - 0.015, L.domeBaseY + 0.016],
        [L.rDomeBase + 0.026, L.domeBaseY + 0.028],
        [L.rDomeBase - 0.028, L.domeBaseY + 0.028],
        [L.rCurbInner + 0.012, L.curbTopY + 0.012],
        [L.rCurbInner + 0.012, L.curbTopY - 0.01]
    ], drumSegs));
    const flashingCollar = markNamedPart(makeMesh('dome_flashing_collar', collarGeo, matFrame));
    animGroup.add(flashingCollar);
    collarGeo.dispose();

    // Interior architectural tension ring & localized night cove light strip
    const tensionRingGeo = new THREE.TorusGeometry(L.rCurbInner - 0.016, 0.018, 8, drumSegs);
    const tensionRing = markNamedPart(makeMesh('interior_tension_ring', tensionRingGeo, matBrass));
    tensionRing.rotation.x = Math.PI * 0.5;
    tensionRing.position.set(0, 0.255, 0);
    animGroup.add(tensionRing);
    tensionRingGeo.dispose();

    const coveGlowGeo = new THREE.TorusGeometry(L.rCurbInner - 0.024, 0.011, 6, drumSegs);
    const coveGlow = markNamedPart(makeMesh('interior_cove_glow', coveGlowGeo, matEmissive, false));
    coveGlow.rotation.x = Math.PI * 0.5;
    coveGlow.position.set(0, 0.228, 0);
    animGroup.add(coveGlow);
    coveGlowGeo.dispose();

    // ---- 2. Main Sculpted Glass Dome Shell & Structural Ribs ----
    const evalDomeProfile = (t) => {
        const thetaMax = Math.acos(L.rOculus / L.rDomeBase);
        const theta = t * thetaMax;
        const r = L.rDomeBase * Math.cos(theta);
        const yNorm = Math.sin(theta) / Math.sin(thetaMax);
        const y = L.domeBaseY + yNorm * (L.oculusBaseY - L.domeBaseY);
        return { r, y };
    };

    const domeGlassPts = [];
    const domeSteps = lodSeg(14, 10);
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const pt = evalDomeProfile(t);
        domeGlassPts.push([pt.r, pt.y]);
    }
    const domeGlassGeo = makeLatheProfile(domeGlassPts, drumSegs);
    const domeGlassMesh = markNamedPart(makeMesh('dome_glass_shell', domeGlassGeo, matGlass, false));
    animGroup.add(domeGlassMesh);
    domeGlassGeo.dispose();

    // Mid-height horizontal purlin ring (slightly inset from rib crowns to prevent Z-fighting)
    const midPt = evalDomeProfile(0.5);
    const purlinGeo = new THREE.TorusGeometry(midPt.r + 0.010, 0.015, 8, drumSegs);
    const purlinRing = markNamedPart(makeMesh('dome_purlin_ring', purlinGeo, matFrame));
    purlinRing.rotation.x = Math.PI * 0.5;
    purlinRing.position.set(0, midPt.y, 0);
    animGroup.add(purlinRing);
    purlinGeo.dispose();

    // Meridian arch ribs + brass mounting shoes driven by ribCount
    const ribShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.056, 0.088, 0.008, 1, 2.5));
    const ribArcSteps = 10;
    for (let i = 0; i < L.ribTotal; i++) {
        const ang = (i / L.ribTotal) * Math.PI * 2;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const ribPts = [];
        for (let s = 0; s <= ribArcSteps; s++) {
            const t = s / ribArcSteps;
            const pt = evalDomeProfile(t);
            const rOut = pt.r + 0.016;
            const yOut = pt.y + (s === 0 ? -0.012 : (s === ribArcSteps ? 0.014 : 0));
            ribPts.push([ca * rOut, yOut, sa * rOut]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.022, 0.019, 0.016], lodSeg(14, 10), 6, {
            profile: 'd_trim',
            aspect: 1.35,
            normalHint: [ca, 0.35, sa],
            capEnds: true
        });
        const ribMesh = makeMesh(`dome_rib_${i + 1}`, ribGeo, matFrame);
        animGroup.add(ribMesh);
        ribGeo.dispose();

        const shoe = makeMesh(`rib_anchor_shoe_${i + 1}`, ribShoeGeo, matBrass);
        shoe.position.set(ca * (L.rDomeBase + 0.022), L.domeBaseY + 0.018, sa * (L.rDomeBase + 0.022));
        shoe.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(shoe);
    }
    ribShoeGeo.dispose();

    // Upper compression oculus ring framing the ventilation aperture
    const oculusRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOculus - 0.028, L.oculusBaseY - 0.012],
        [L.rOculus + 0.036, L.oculusBaseY - 0.012],
        [L.rOculus + 0.036, L.oculusBaseY + L.oculusRingH],
        [L.rOculus - 0.028, L.oculusBaseY + L.oculusRingH],
        [L.rOculus - 0.028, L.oculusBaseY - 0.012]
    ], lodSeg(24, 16)));
    const oculusRing = markNamedPart(makeMesh('oculus_compression_ring', oculusRingGeo, matFrame));
    animGroup.add(oculusRing);
    oculusRingGeo.dispose();

    // Stationary rear hinge clevis mounted on oculus ring
    const hingeZ = -(L.rOculus + 0.022);
    const hingeY = L.oculusBaseY + L.oculusRingH;
    const clevisBase = markNamedPart(makeMesh('vent_hinge_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.038, 0.044, 0.008, 1, 2.4)), matBrass));
    clevisBase.position.set(0, hingeY - 0.012, hingeZ - 0.006);
    animGroup.add(clevisBase);

    // ---- 3. Hinged Crown Oculus Ventilation Cupola (`vent_lid_pivot`) ----
    const ventLidPivot = markNamedPart(mountPivotAtLocal('vent_lid_pivot', animGroup, [0, hingeY, hingeZ], {
        role: 'vent_hatch_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-65, 0] },
        defaultOpenRatio: openAmount
    }));
    const ventOff = makeOffsetGroup(ventLidPivot, 'vent_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

    const cupolaCenterZ = -hingeZ;
    const cupolaRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rOculus - 0.018, -0.008],
        [L.rOculus + 0.032, -0.008],
        [L.rOculus + 0.032, 0.034],
        [L.rOculus - 0.018, 0.034],
        [L.rOculus - 0.018, -0.008]
    ], lodSeg(24, 16)));
    const cupolaRim = markNamedPart(makeMesh('vent_cupola_rim', cupolaRimGeo, matBrass));
    cupolaRim.position.set(0, 0.004, cupolaCenterZ);
    ventOff.add(cupolaRim);
    cupolaRimGeo.dispose();

    const cupolaGlassGeo = makeLatheProfile([
        [L.rOculus + 0.006, 0.024],
        [L.rOculus * 0.84, 0.072],
        [L.rOculus * 0.52, 0.118],
        [L.rOculus * 0.22, L.cupolaH - 0.006],
        [0, L.cupolaH]
    ], lodSeg(24, 16));
    const cupolaGlass = markNamedPart(makeMesh('vent_cupola_glass', cupolaGlassGeo, matGlass, false));
    cupolaGlass.position.set(0, 0, cupolaCenterZ);
    ventOff.add(cupolaGlass);
    cupolaGlassGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupolaH - 0.014],
        [0.048, L.cupolaH - 0.014],
        [0.052, L.cupolaH + 0.006],
        [0.024, L.cupolaH + 0.022],
        [0.030, L.cupolaH + 0.048],
        [0.014, L.cupolaH + 0.072],
        [0.018, L.cupolaH + 0.092],
        [0, L.cupolaH + 0.112]
    ], lodSeg(16, 12)));
    const crownFinial = markNamedPart(makeMesh('vent_crown_finial', finialGeo, matBrass));
    crownFinial.position.set(0, 0, cupolaCenterZ);
    ventOff.add(crownFinial);
    finialGeo.dispose();

    const oculusGlowGeo = new THREE.TorusGeometry(L.rOculus - 0.008, 0.009, 6, lodSeg(20, 14));
    const oculusGlow = makeMesh('vent_oculus_glow', oculusGlowGeo, matEmissive, false);
    oculusGlow.rotation.x = Math.PI * 0.5;
    oculusGlow.position.set(0, 0.014, cupolaCenterZ);
    ventOff.add(oculusGlow);
    oculusGlowGeo.dispose();

    const hingeKnuckle = makeMesh('vent_hinge_knuckle', makeRoundedBox(0.064, 0.028, 0.036, 0.006, 1, 2.4), matFrame);
    hingeKnuckle.position.set(0, 0.012, 0.004);
    ventOff.add(hingeKnuckle);

    const frontLatch = markNamedPart(makeMesh('vent_front_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.026, 0.036, 0.006, 1, 2.4)), matBrass));
    frontLatch.position.set(0, 0.014, cupolaCenterZ + L.rOculus + 0.028);
    ventOff.add(frontLatch);

    // ---- 4. Tertiary Corner Finials, Asymmetric Drainage Grate & Spec Plaque ----
    if (hasCornerFinials) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.068, 0.145, 0.010, 1, 2.5));
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.056, 0],
            [0.056, 0.024],
            [0.036, 0.044],
            [0.044, 0.072],
            [0.024, 0.098],
            [0, 0.112]
        ], lodSeg(14, 10)));
        for (let i = 0; i < cornerSigns.length; i++) {
            const [sx, sz] = cornerSigns[i];
            const px = sx * 0.84;
            const pz = sz * 0.84;
            const plinth = makeMesh(`corner_finial_plinth_${i + 1}`, plinthGeo, matTrim);
            plinth.position.set(px, L.baseSlabH + 0.026, pz);
            const cap = makeMesh(`corner_finial_cap_${i + 1}`, capGeo, matBrass);
            cap.position.set(px, L.baseSlabH + 0.052, pz);
            animGroup.add(plinth, cap);
        }
        plinthGeo.dispose();
        capGeo.dispose();
    }

    // Hero asymmetric roof drainage scupper grate (+X / +Z apron) & front inspection nameplate
    const drainGrate = markNamedPart(makeMesh('roof_drain_grate', makeRecessedPanel(0.24, 0.032, 0.16, 0.022, 0.018, 0.005, { upAxis: '+y' }), matFrame));
    drainGrate.position.set(0.54, L.baseSlabH + 0.008, 0.86);
    animGroup.add(drainGrate);

    const plaquePlate = markNamedPart(makeMesh('skylight_spec_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.105, 0.024, 0.006, 1, 2.5)), matFrame));
    plaquePlate.position.set(-0.46, L.baseSlabH * 0.5 + 0.004, L.tileSize * 0.5 - 0.016);
    animGroup.add(plaquePlate);

    mountSurfaceDecal('skylight_spec_decal', plaquePlate, matPlaqueDecal, [0.27, 0.082], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045
    });

    // ---- 5. Standard Modular 2m Snap Sockets & Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_roof', 'modular_wall'] });
    addSocket('top_stack', ventOff, [0, L.cupolaH + 0.112, cupolaCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(deckGroup, { name: 'col_skylight_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(domeGlassMesh, { name: 'col_skylight_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });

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