// Asset: rocket_docking_port | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (IDSS Spacecraft Docking Collar)
// Features: Counter-rotating capture & seal rings (radial_z AO), guide petals, COAS lidar mast & umbilical manifold.

export const meta = {
    id: 'rocket_docking_port',
    name: 'Rocket Docking Port',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'airlock_dock'],
    sceneTags: ['rocket', 'docking_port', 'spacecraft', 'airlock', 'orbital', 'space_station', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_ceramic', options: ['nasa_ceramic', 'orbital_titanium', 'mars_expedition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        latchCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasGuidePetals: { type: 'boolean', group: 'structure', default: true },
        hasAlignmentTarget: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'NASA Ceramic IDSS',
            values: { colorway: 'nasa_ceramic', accentColor: '', latchCount: 6, hasGuidePetals: true, hasAlignmentTarget: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Collar',
            values: { colorway: 'orbital_titanium', accentColor: '', latchCount: 4, hasGuidePetals: false, hasAlignmentTarget: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Latch Mars Port',
            values: { colorway: 'mars_expedition', accentColor: '', latchCount: 8, hasGuidePetals: true, hasAlignmentTarget: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Orbital Night Beacon',
            values: { colorway: 'nasa_ceramic', accentColor: '#00E5FF', latchCount: 6, hasGuidePetals: true, hasAlignmentTarget: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Flush Titanium Lidar Port',
            values: { colorway: 'orbital_titanium', accentColor: '#FF9E2C', latchCount: 8, hasGuidePetals: false, hasAlignmentTarget: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['orbital_solar_array', 'space_cargo_airlock', 'rocket_thruster_nozzle', 'lunar_rover_chassis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_ceramic', 'orbital_titanium', 'mars_expedition'], 'nasa_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const latchCount = clampInt(options.latchCount, 4, 8, 6);
    const hasGuidePetals = options.hasGuidePetals !== undefined ? Boolean(options.hasGuidePetals) : true;
    const hasAlignmentTarget = options.hasAlignmentTarget !== undefined ? Boolean(options.hasAlignmentTarget) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, latchCount, hasGuidePetals, hasAlignmentTarget, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nasa_ceramic: {
            hull: '#E8EDF2',
            frame: '#3A414A',
            ring: '#B8C4D0',
            brass: '#D4A24C',
            rubber: '#252932',
            stripe: '#D95B26',
            glow: '#00E5FF'
        },
        orbital_titanium: {
            hull: '#7A8694',
            frame: '#2E343D',
            ring: '#CBD4DE',
            brass: '#C9963B',
            rubber: '#1E222A',
            stripe: '#2F6FD6',
            glow: '#3FB950'
        },
        mars_expedition: {
            hull: '#D8C7B4',
            frame: '#463C38',
            ring: '#B8A898',
            brass: '#D48A3B',
            rubber: '#292320',
            stripe: '#C93B4B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        latchCount,
        hasGuidePetals,
        hasAlignmentTarget,
        baseW: 1.48 * S,
        baseH: 0.16 * S,
        baseD: 1.08 * S,
        portY: 0.86 * S,
        rTunnel: 0.58 * S,
        tunnelLen: 0.84 * S,
        tunnelCenterZ: -0.06 * S,
        frontRingZ: 0.43 * S,
        innerRingZ: 0.34 * S,
        rOuterRing: 0.61 * S,
        rInnerRing: 0.45 * S,
        rHatch: 0.39 * S,
        rPortHole: 0.135 * S,
        rGauge: 0.088 * S,
        frontDockFaceZ: 0.56 * S,
        aftDockFaceZ: -0.58 * S,
        umbilicalX: -0.70 * S,
        umbilicalY: 0.56 * S,
        umbilicalZ: -0.10 * S,
        targetX: 0.46 * S,
        targetY: 1.32 * S,
        targetZ: -0.14 * S
    });

    const matHull = makeMat('mat_dock_hull', 'primary_surface', {
        color: pal.hull,
        roughness: 0.44,
        metalness: 0.12,
        hdrMetalness: 0.28,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matRing = makeMat('mat_dock_ring', 'metal_hardware', {
        color: pal.ring,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matBrassStatic = makeMat('mat_dock_brass_static', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_dock_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matStripe = makeMat('mat_dock_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.46,
        metalness: 0.08
    });
    const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
    });
    const matChamber = makeMat('mat_dock_chamber', 'secondary_trim', {
        color: '#151922',
        roughness: 0.65,
        metalness: 0.20
    });
    const matGlow = makeMat('mat_dock_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true,
        aoAxis: 'radial_z'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_hull) matByName.mat_dock_hull.color.set(p.hull);
        if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
        if (matByName.mat_dock_ring) matByName.mat_dock_ring.color.set(p.ring);
        if (matByName.mat_dock_brass) matByName.mat_dock_brass.color.set(p.brass);
        if (matByName.mat_dock_brass_static) matByName.mat_dock_brass_static.color.set(p.brass);
        if (matByName.mat_dock_rubber) matByName.mat_dock_rubber.color.set(p.rubber);
        if (matByName.mat_dock_stripe) matByName.mat_dock_stripe.color.set(p.stripe);
        if (matByName.mat_dock_beacon) {
            matByName.mat_dock_beacon.color.set(g);
            setDayEmissive(matByName.mat_dock_beacon, g, 0.30);
            setNightEmissive(matByName.mat_dock_beacon, g, 1.60);
        }
        if (matByName.mat_dock_gauge) {
            setDayEmissive(matByName.mat_dock_gauge, g, 0.22);
            setNightEmissive(matByName.mat_dock_gauge, g, 1.15);
        }
    });

    const segRing = lodSeg(24, 16);
    const segMed = lodSeg(16, 10);
    const segSm = lodSeg(10, 8);

    // 1. Structural Deck Plinth & Cradle Saddle
    const baseSlab = markNamedPart(makeMesh(
        'dock_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matFrame
    ));
    baseSlab.position.set(0, L.baseH * 0.5, L.tunnelCenterZ);
    animGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.26 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const footPad = makeMesh(`dock_foot_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            footPad.position.set(sx * (L.baseW * 0.40), 0.022 * S, L.tunnelCenterZ + sz * (L.baseD * 0.37));
            animGroup.add(footPad);

            const anchorBolt = makeMesh(`dock_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
            anchorBolt.position.set(sx * (L.baseW * 0.40), L.baseH - 0.004 * S, L.tunnelCenterZ + sz * (L.baseD * 0.37));
            animGroup.add(anchorBolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const cradleSaddle = markNamedPart(makeMesh(
        'dock_cradle_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.34 * S, 0.72 * S, 0.036 * S, 2, 2.5, 0.88)),
        matFrame
    ));
    cradleSaddle.position.set(0, L.baseH + 0.14 * S, L.tunnelCenterZ);
    animGroup.add(cradleSaddle);

    const gussetPts = [
        [0, 0], [0.28 * S, 0], [0.06 * S, 0.42 * S], [0, 0.42 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.10 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`dock_side_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gusset.position.set(sx * 0.41 * S, L.baseH - 0.01 * S, L.tunnelCenterZ);
        if (sx < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // 2. Main Pressurized Airlock Tunnel Hull & Thermal Collar Bands
    const halfLen = L.tunnelLen * 0.5;
    const tunnelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -halfLen],
        [L.rTunnel * 0.90, -halfLen],
        [L.rTunnel * 1.03, -halfLen + 0.05 * S],
        [L.rTunnel * 1.03, -halfLen + 0.14 * S],
        [L.rTunnel * 0.97, -halfLen + 0.17 * S],
        [L.rTunnel * 0.97, halfLen - 0.16 * S],
        [L.rTunnel * 1.02, halfLen - 0.12 * S],
        [L.rTunnel * 1.02, halfLen - 0.03 * S],
        [L.rTunnel * 0.82, halfLen],
        [0, halfLen]
    ], segRing));
    tunnelGeo.rotateX(Math.PI * 0.5);
    const tunnelHull = markNamedPart(makeMesh('dock_tunnel_hull', tunnelGeo, matHull));
    tunnelHull.position.set(0, L.portY, L.tunnelCenterZ);
    animGroup.add(tunnelHull);

    const bandGeo = makeLatheProfile([
        [L.rTunnel * 0.96, -0.045 * S],
        [L.rTunnel * 1.015, -0.038 * S],
        [L.rTunnel * 1.015, 0.038 * S],
        [L.rTunnel * 0.96, 0.045 * S],
        [L.rTunnel * 0.96, -0.045 * S]
    ], segRing);
    bandGeo.rotateX(Math.PI * 0.5);
    const bandFront = makeMesh('dock_thermal_band_front', bandGeo, matStripe);
    bandFront.position.set(0, L.portY, L.tunnelCenterZ + 0.14 * S);
    const bandRear = makeMesh('dock_thermal_band_rear', bandGeo, matFrame);
    bandRear.position.set(0, L.portY, L.tunnelCenterZ - 0.16 * S);
    animGroup.add(bandFront, bandRear);
    bandGeo.dispose();

    // Top radiator fins & stencil shroud (top-down polish)
    const stencilPlate = markNamedPart(makeMesh(
        'dock_top_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.08 * S, 0.32 * S, 0.016 * S, 2, 2.5)),
        matHull
    ));
    stencilPlate.position.set(0, L.portY + L.rTunnel * 0.96, L.tunnelCenterZ + 0.06 * S);
    animGroup.add(stencilPlate);

    const matStencil = makeCanvasDecal('mat_dock_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(10, 10, w - 20, 34);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IDSS-04', w * 0.5, h * 0.48, w - 48);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('DOCKING PORT', w * 0.5, h * 0.78, w - 48);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.10 });
    mountSurfaceDecal('dock_id_stencil', stencilPlate, matStencil, [0.38 * S, 0.22 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const finGeo = makeRoundedBox(0.032 * S, 0.09 * S, 0.28 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fx = (-0.15 + i * 0.10) * S;
        const fin = makeMesh(`dock_radiator_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(fx, L.portY + L.rTunnel * 0.96, L.tunnelCenterZ - 0.22 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 3. Aft Bulkhead Flange, Pressure Hatch & Rear Detail (back_34 polish)
    const aftFlangeGeo = makeLatheProfile([
        [L.rTunnel * 0.72, -0.05 * S],
        [L.rTunnel * 1.07, -0.05 * S],
        [L.rTunnel * 1.07, 0.04 * S],
        [L.rTunnel * 0.72, 0.04 * S],
        [L.rTunnel * 0.72, -0.05 * S]
    ], segRing);
    aftFlangeGeo.rotateX(Math.PI * 0.5);
    const aftFlange = markNamedPart(makeMesh('dock_aft_flange', aftFlangeGeo, matFrame));
    aftFlange.position.set(0, L.portY, L.tunnelCenterZ - halfLen - 0.02 * S);
    animGroup.add(aftFlange);
    aftFlangeGeo.dispose();

    const aftHatchGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rHatch * 0.98, -0.04 * S],
        [L.rHatch * 1.04, 0.01 * S],
        [L.rHatch * 1.04, 0.04 * S],
        [0, 0.04 * S]
    ], segRing);
    aftHatchGeo.rotateX(Math.PI * 0.5);
    const aftHatch = markNamedPart(makeMesh('dock_aft_hatch', aftHatchGeo, matHull));
    aftHatch.position.set(0, L.portY, L.tunnelCenterZ - halfLen - 0.045 * S);
    animGroup.add(aftHatch);
    aftHatchGeo.dispose();

    const matAftBadge = makeCanvasDecal('mat_dock_aft_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRESSURE', w * 0.5, h * 0.42, w * 0.68);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('SEALED', w * 0.5, h * 0.62, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('dock_aft_hatch_badge', aftHatch, matAftBadge, [L.rHatch * 1.35, L.rHatch * 1.35], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const aftBoltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.036 * S, 6);
    aftBoltGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const b = makeMesh(`dock_aft_bolt_${i + 1}`, aftBoltGeo, matBrassStatic);
        b.position.set(Math.cos(ang) * L.rTunnel * 0.92, L.portY + Math.sin(ang) * L.rTunnel * 0.92, L.tunnelCenterZ - halfLen - 0.068 * S);
        animGroup.add(b);
    }
    aftBoltGeo.dispose();

    // 4. Front Recessed Pressure Hatch, Rubber Gasket & Armored Porthole
    const gasketGeo = makeLatheProfile([
        [L.rHatch * 0.96, -0.028 * S],
        [L.rInnerRing * 1.06, -0.028 * S],
        [L.rInnerRing * 1.08, 0.024 * S],
        [L.rHatch * 0.96, 0.024 * S],
        [L.rHatch * 0.96, -0.028 * S]
    ], segRing);
    gasketGeo.rotateX(Math.PI * 0.5);
    const frontGasket = markNamedPart(makeMesh('dock_front_gasket', gasketGeo, matRubber));
    frontGasket.position.set(0, L.portY, L.innerRingZ - 0.02 * S);
    animGroup.add(frontGasket);
    gasketGeo.dispose();

    const innerHatchGeo = makeLatheProfile([
        [0, -0.03 * S],
        [L.rHatch, -0.03 * S],
        [L.rHatch, 0.025 * S],
        [L.rHatch * 0.86, 0.042 * S],
        [0, 0.042 * S]
    ], segRing);
    innerHatchGeo.rotateX(Math.PI * 0.5);
    const innerHatch = markNamedPart(makeMesh('dock_inner_hatch', innerHatchGeo, matFrame));
    innerHatch.position.set(0, L.portY, L.innerRingZ - 0.045 * S);
    animGroup.add(innerHatch);
    innerHatchGeo.dispose();

    const portholeChamber = makeMesh('dock_porthole_chamber', new THREE.CylinderGeometry(L.rPortHole * 0.92, L.rPortHole * 0.92, 0.04 * S, segMed), matChamber);
    portholeChamber.rotation.x = Math.PI * 0.5;
    portholeChamber.position.set(0, L.portY, L.innerRingZ + 0.002 * S);
    animGroup.add(portholeChamber);

    const portholeBezelGeo = makeLatheProfile([
        [L.rPortHole * 0.88, -0.02 * S],
        [L.rPortHole * 1.24, -0.02 * S],
        [L.rPortHole * 1.18, 0.036 * S],
        [L.rPortHole * 0.92, 0.036 * S],
        [L.rPortHole * 0.88, -0.02 * S]
    ], segMed);
    portholeBezelGeo.rotateX(Math.PI * 0.5);
    const portholeBezel = markNamedPart(makeMesh('dock_porthole_bezel', portholeBezelGeo, matBrassStatic));
    portholeBezel.position.set(0, L.portY, L.innerRingZ + 0.008 * S);
    animGroup.add(portholeBezel);
    portholeBezelGeo.dispose();

    const portholeGlassGeo = makeLatheProfile([
        [0, 0],
        [L.rPortHole * 0.92, 0],
        [L.rPortHole * 0.90, 0.022 * S],
        [L.rPortHole * 0.62, 0.046 * S],
        [0, 0.056 * S]
    ], segMed);
    portholeGlassGeo.rotateX(Math.PI * 0.5);
    const portholeGlass = makeMesh('dock_porthole_glass', portholeGlassGeo, matGlass, false);
    portholeGlass.position.set(0, L.portY, L.innerRingZ + 0.008 * S);
    animGroup.add(portholeGlass);
    portholeGlassGeo.dispose();

    // 5. Left-Flank Umbilical Manifold, Flex Conduit & Circular Pressure Gauge
    const umbilicalBox = markNamedPart(makeMesh(
        'dock_umbilical_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.32 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    umbilicalBox.position.set(L.umbilicalX, L.umbilicalY, L.umbilicalZ);
    animGroup.add(umbilicalBox);

    makeStrutBetween('dock_umbilical_bracket_top', [L.umbilicalX + 0.06 * S, L.umbilicalY + 0.11 * S, L.umbilicalZ], [-L.rTunnel * 0.85, L.umbilicalY + 0.14 * S, L.umbilicalZ], 0.032 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
    makeStrutBetween('dock_umbilical_bracket_bot', [L.umbilicalX + 0.06 * S, L.umbilicalY - 0.11 * S, L.umbilicalZ], [-L.rTunnel * 0.85, L.umbilicalY - 0.14 * S, L.umbilicalZ], 0.032 * S, matFrame, { embed: 0.025 * S, parent: animGroup });

    const sideFlangeGeo = makeLatheProfile([
        [0.042 * S, 0], [0.078 * S, 0], [0.078 * S, 0.028 * S], [0.056 * S, 0.028 * S], [0.056 * S, 0.11 * S], [0.042 * S, 0.11 * S], [0.042 * S, 0]
    ], segSm);
    const sidePort = makeMesh('dock_umbilical_port_flange', sideFlangeGeo, matBrassStatic);
    sidePort.rotation.z = Math.PI * 0.5;
    sidePort.position.set(L.umbilicalX - 0.10 * S, L.umbilicalY - 0.04 * S, L.umbilicalZ);
    animGroup.add(sidePort);
    sideFlangeGeo.dispose();

    const flexHoseGeo = makeTaperedTube([
        [L.umbilicalX, L.umbilicalY + 0.15 * S, L.umbilicalZ - 0.02 * S],
        [L.umbilicalX - 0.04 * S, L.umbilicalY + 0.34 * S, L.umbilicalZ - 0.04 * S],
        [-L.rTunnel * 0.92, L.portY + 0.16 * S, L.umbilicalZ - 0.04 * S],
        [-L.rTunnel * 0.72, L.portY + 0.14 * S, L.umbilicalZ - 0.04 * S]
    ], 0.032 * S, 14, 8);
    animGroup.add(makeMesh('dock_umbilical_hose', flexHoseGeo, matRubber));
    flexHoseGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rGauge * 1.12, -0.028 * S],
        [L.rGauge * 1.12, 0.032 * S],
        [L.rGauge * 0.96, 0.042 * S],
        [0, 0.042 * S]
    ], segMed);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('dock_pressure_gauge_body', gaugeBodyGeo, matBrassStatic));
    gaugeBody.position.set(L.umbilicalX, L.umbilicalY + 0.05 * S, L.umbilicalZ + 0.16 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_dock_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.75, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kPa', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('dock_pressure_gauge_dial', gaugeBody, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 6. Primary Rotary Mechanism: Outer Hard-Capture Docking Ring (centered at [0, 0, 0], radial_z AO)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portY, L.frontRingZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rInnerRing * 1.04, -0.075 * S],
        [L.rOuterRing, -0.075 * S],
        [L.rOuterRing * 1.03, -0.025 * S],
        [L.rOuterRing * 1.03, 0.048 * S],
        [L.rOuterRing * 0.96, 0.082 * S],
        [L.rInnerRing * 1.08, 0.082 * S],
        [L.rInnerRing * 1.04, 0.048 * S],
        [L.rInnerRing * 1.04, -0.075 * S]
    ], segRing));
    outerRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('dock_outer_capture_ring', outerRingGeo, matRing)));
    outerRingGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.105 * S, 0.135 * S, 0.014 * S, 1, 2.5));
    const latchPinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.115 * S, 8);
    latchPinGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < L.latchCount; i++) {
        const ang = (i / L.latchCount) * Math.PI * 2;
        const rLatch = L.rOuterRing * 0.99;
        const latch = makeMesh(`dock_capture_latch_${i + 1}`, latchGeo, matBrass);
        latch.position.set(Math.cos(ang) * rLatch, Math.sin(ang) * rLatch, 0.025 * S);
        latch.rotation.z = ang;
        ringOuterPivot.add(latch);

        const pin = makeMesh(`dock_latch_pin_${i + 1}`, latchPinGeo, matRing);
        pin.position.set(Math.cos(ang) * (rLatch - 0.045 * S), Math.sin(ang) * (rLatch - 0.045 * S), 0.045 * S);
        ringOuterPivot.add(pin);
    }
    latchGeo.dispose();
    latchPinGeo.dispose();

    // 4 localized docking guide LED beacons embedded in the outer ring face
    const ledGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rLed = (L.rOuterRing + L.rInnerRing) * 0.51;
        const led = makeMesh(`dock_ring_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(Math.cos(ang) * rLed, Math.sin(ang) * rLed, 0.082 * S);
        ringOuterPivot.add(led);
    }
    ledGeo.dispose();

    // Optional Androgynous Alignment Guide Petals (Structure Knob)
    if (L.hasGuidePetals) {
        const petalPts = [
            [-0.14 * S, 0],
            [0.14 * S, 0],
            [0.085 * S, 0.21 * S],
            [-0.085 * S, 0.21 * S]
        ];
        const petalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(petalPts, 0.036 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }));
        const bumperGeo = makeRoundedBox(0.19 * S, 0.028 * S, 0.032 * S, 0.008 * S, 1, 2.5);
        for (let p = 0; p < 3; p++) {
            const ang = (p / 3) * Math.PI * 2 + Math.PI * 0.5;
            const petalGroup = new THREE.Group();
            petalGroup.rotation.z = ang - Math.PI * 0.5;
            ringOuterPivot.add(petalGroup);

            const petal = makeMesh(`dock_guide_petal_${p + 1}`, petalGeo, matRing);
            petal.position.set(0, L.rInnerRing * 1.12, 0.055 * S);
            petal.rotation.x = 0.62;
            petalGroup.add(petal);

            const bumper = makeMesh(`dock_petal_bumper_${p + 1}`, bumperGeo, matBrass);
            bumper.position.set(0, L.rInnerRing * 1.07, 0.145 * S);
            bumper.rotation.x = 0.62;
            petalGroup.add(bumper);
        }
        petalGeo.dispose();
        bumperGeo.dispose();
    }

    // 7. Secondary Rotary Mechanism: Counter-Rotating Inner Seal Cam Ring
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portY, L.innerRingZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: -10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rInnerRing * 0.98, L.rInnerRing * 0.87, 0.44),
        0.048 * S,
        0.009 * S,
        {
            axis: 'z',
            bevelSegments: 1,
            holes: [
                Array.from({ length: 16 }, (_, idx) => {
                    const a = (idx / 16) * Math.PI * 2;
                    return [Math.cos(a) * L.rHatch * 0.84, Math.sin(a) * L.rHatch * 0.84];
                })
            ]
        }
    ));
    ringInnerPivot.add(markNamedPart(makeMesh('dock_inner_seal_ring', innerCogGeo, matBrass)));
    innerCogGeo.dispose();

    const camGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.068 * S, 0.010 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c / 4) * Math.PI * 2;
        const cam = makeMesh(`dock_inner_cam_${c + 1}`, camGeo, matRing);
        cam.position.set(Math.cos(ang) * L.rHatch * 0.95, Math.sin(ang) * L.rHatch * 0.95, 0.025 * S);
        cam.rotation.z = ang;
        ringInnerPivot.add(cam);
    }
    camGeo.dispose();

    // 8. Optional Asymmetric COAS Optical Lidar Alignment Mast (Structure Knob, outside ring sweep)
    if (L.hasAlignmentTarget) {
        const mountBase = makeMesh(
            'dock_lidar_mount_base',
            makeRoundedBox(0.18 * S, 0.14 * S, 0.22 * S, 0.020 * S, 1, 2.5),
            matFrame
        );
        mountBase.position.set(L.targetX - 0.04 * S, L.targetY - 0.05 * S, L.targetZ);
        mountBase.rotation.z = -0.58;
        animGroup.add(mountBase);

        const targetArmPivot = markNamedPart(mountPivotAtLocal('target_arm_pivot', animGroup, [L.targetX, L.targetY, L.targetZ], {
            role: 'sensor_mast',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-25, 45] }
        }));

        const stalk = makeMesh('dock_lidar_stalk', makeRoundedBox(0.065 * S, 0.22 * S, 0.065 * S, 0.012 * S, 1, 2.5), matFrame);
        stalk.position.set(0, 0.10 * S, 0);
        targetArmPivot.add(stalk);

        const sensorHead = markNamedPart(makeMesh(
            'dock_lidar_head',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.24 * S, 0.024 * S, 2, 2.5)),
            matHull
        ));
        sensorHead.position.set(0, 0.23 * S, 0.03 * S);
        targetArmPivot.add(sensorHead);

        const lensBezelGeo = makeLatheProfile([
            [0.032 * S, 0], [0.052 * S, 0], [0.052 * S, 0.045 * S], [0.038 * S, 0.045 * S], [0.032 * S, 0]
        ], segSm);
        lensBezelGeo.rotateX(Math.PI * 0.5);
        const lensBezel = makeMesh('dock_lidar_bezel', lensBezelGeo, matBrassStatic);
        lensBezel.position.set(0, 0.23 * S, 0.145 * S);
        targetArmPivot.add(lensBezel);
        lensBezelGeo.dispose();

        const lensCore = makeMesh('dock_lidar_optic', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
        lensCore.position.set(0, 0.23 * S, 0.165 * S);
        targetArmPivot.add(lensCore);

        const antennaGeo = new THREE.CylinderGeometry(0.008 * S, 0.012 * S, 0.24 * S, 6);
        const antenna = makeMesh('dock_lidar_antenna', antennaGeo, matRing);
        antenna.position.set(0.055 * S, 0.39 * S, -0.04 * S);
        targetArmPivot.add(antenna);
        antennaGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.portY, L.frontDockFaceZ], [0, 0, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('port_b', animGroup, [0, L.portY, L.aftDockFaceZ], [0, Math.PI, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('umbilical_port', animGroup, [L.umbilicalX - 0.21 * S, L.umbilicalY - 0.04 * S, L.umbilicalZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(tunnelHull, { name: 'col_dock_tunnel', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ringOuterPivot, { name: 'col_dock_ring', type: 'box', parentNode: ringOuterPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}