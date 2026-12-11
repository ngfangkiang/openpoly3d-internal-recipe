// Asset: sextant_navigation_tool | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted brass maritime sextant with articulated index arm, optical telescope, horizon mirror, sun-shade filter bank, rear walnut grip with compass medallion, and optional walnut display plinth.

export const meta = {
    id: 'sextant_navigation_tool',
    name: 'Nautical Brass Sextant',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_instrument', 'celestial_navigation'],
    sceneTags: ['sextant', 'navigation', 'maritime', 'brass', 'optics', 'science', 'astronomy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_brass', options: ['royal_brass', 'obsidian_navigator', 'ivory_observatory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        arcRadius: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.54, step: 0.02 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasShadeFilters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Brass Museum Sextant', values: { colorway: 'royal_brass', accentColor: '', arcRadius: 0.48, hasDisplayStand: true, hasShadeFilters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Field Pocket Sextant', values: { colorway: 'ivory_observatory', accentColor: '', arcRadius: 0.42, hasDisplayStand: false, hasShadeFilters: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Admiral Observatory', values: { colorway: 'royal_brass', accentColor: '#FF9E2C', arcRadius: 0.54, hasDisplayStand: true, hasShadeFilters: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Celestial Sighting', values: { colorway: 'obsidian_navigator', accentColor: '#00E5FF', arcRadius: 0.48, hasDisplayStand: true, hasShadeFilters: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Deck Instrument', values: { colorway: 'obsidian_navigator', accentColor: '#FF9E2C', arcRadius: 0.50, hasDisplayStand: false, hasShadeFilters: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_armillary_sphere', 'marine_chronometer_box', 'celestial_star_globe', 'brass_spyglass_telescope'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_brass', 'obsidian_navigator', 'ivory_observatory'], 'royal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const arcRadiusRaw = clamp(options.arcRadius, 0.42, 0.54, 0.48);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasShadeFilters = options.hasShadeFilters !== undefined ? Boolean(options.hasShadeFilters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, arcRadius: arcRadiusRaw, hasDisplayStand, hasShadeFilters, nightMode, scale: S });

    const PALETTES = {
        royal_brass: {
            frame: '#B88435', brass: '#D4A24C', silver: '#CFD8E2',
            wood: '#6E4726', velvet: '#24364A', glow: '#FF9E2C', plaqueBg: '#181E28'
        },
        obsidian_navigator: {
            frame: '#3A414A', brass: '#C79646', silver: '#B8C4D0',
            wood: '#4B3220', velvet: '#1C2836', glow: '#00E5FF', plaqueBg: '#11161F'
        },
        ivory_observatory: {
            frame: '#E8DFD1', brass: '#D4A24C', silver: '#DCE4EC',
            wood: '#8C5B32', velvet: '#2E5648', glow: '#3FB950', plaqueBg: '#1D252E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rArc = arcRadiusRaw * S;
    const limbW = 0.088 * S;
    const plinthH = 0.14 * S;
    const limbBotY = hasDisplayStand ? (plinthH + 0.17 * S) : (0.055 * S);
    const apexY = limbBotY + rArc + limbW * 0.5;
    const L = strictLayout({
        S,
        rArc,
        limbW,
        frameDepth: 0.044 * S,
        plinthW: 0.82 * S,
        plinthH,
        plinthD: 0.44 * S,
        limbBotY,
        apexY,
        sectorHalfRad: (36 * Math.PI) / 180,
        armHalfRad: (32 * Math.PI) / 180,
        rHub: 0.068 * S,
        rTube: 0.040 * S,
        tubeLen: 0.30 * S,
        rFilter: 0.036 * S,
        rDrum: 0.026 * S,
        rCore: 0.052 * S,
        indexPreviewRad: hasShadeFilters ? (13 * Math.PI) / 180 : (-11 * Math.PI) / 180
    });

    const matFrame = makeMat('mat_sextant_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matBrass = makeMat('mat_sextant_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSilver = makeMat('mat_sextant_silver', 'secondary_trim', {
        color: pal.silver, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_sextant_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.04, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_sextant_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_sextant_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matMirror = makeMat('mat_sextant_mirror', 'glass_clear', {
        color: '#DCEAF4', roughness: 0.08, metalness: 0.48, hdrMetalness: 0.94
    });
    const matFilterAmber = makeMat('mat_filter_amber', 'glass_clear', {
        color: '#F5A623', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matFilterRuby = makeMat('mat_filter_ruby', 'glass_clear', {
        color: '#D94350', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.60, depthWrite: false
    });
    const matFilterEmerald = makeMat('mat_filter_emerald', 'glass_clear', {
        color: '#34A867', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.60, depthWrite: false
    });
    const matGlow = makeMat('mat_sextant_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sextant_frame) matByName.mat_sextant_frame.color.set(p.frame);
        if (matByName.mat_sextant_brass) matByName.mat_sextant_brass.color.set(p.brass);
        if (matByName.mat_sextant_silver) matByName.mat_sextant_silver.color.set(p.silver);
        if (matByName.mat_sextant_wood) matByName.mat_sextant_wood.color.set(p.wood);
        if (matByName.mat_sextant_velvet) matByName.mat_sextant_velvet.color.set(p.velvet);
        if (matByName.mat_sextant_glow) {
            matByName.mat_sextant_glow.color.set(g);
            setDayEmissive(matByName.mat_sextant_glow, g, 0.28);
            setNightEmissive(matByName.mat_sextant_glow, g, 1.45);
        }
    });

    // Helper: 2D CCW curved arc polygon around [0, 0] centered on -Y
    const makeArcPolygon = (rIn, rOut, halfRad, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const a = -halfRad + (i / segs) * (halfRad * 2);
            pts.push([Math.sin(a) * rOut, -Math.cos(a) * rOut]);
        }
        for (let i = segs; i >= 0; i--) {
            const a = -halfRad + (i / segs) * (halfRad * 2);
            pts.push([Math.sin(a) * rIn, -Math.cos(a) * rIn]);
        }
        return pts;
    };

    // 1. Primary Sextant Frame: Curved Limb Arc + Silvered Scale + A-Frame Lattice
    const limbGeo = makeBeveledExtrude(
        makeArcPolygon(L.rArc - L.limbW * 0.5, L.rArc + L.limbW * 0.5, L.sectorHalfRad, 16),
        L.frameDepth,
        0.007 * S,
        { axis: 'z', bevelSegments: 2, cornerRadius: 0.005 * S }
    );
    const limbMesh = markNamedPart(makeMesh('sextant_limb_arc', limbGeo, matFrame));
    limbMesh.position.set(0, L.apexY, 0);
    animGroup.add(limbMesh);

    const scaleArcGeo = makeBeveledExtrude(
        makeArcPolygon(L.rArc - L.limbW * 0.34, L.rArc + L.limbW * 0.34, L.sectorHalfRad * 0.92, 16),
        0.009 * S,
        0.002 * S,
        { axis: 'z', bevelSegments: 2, cornerRadius: 0.002 * S }
    );
    const scaleArcMesh = markNamedPart(makeMesh('sextant_silver_scale', scaleArcGeo, matSilver));
    scaleArcMesh.position.set(0, L.apexY, L.frameDepth * 0.5 + 0.0045 * S);
    animGroup.add(scaleArcMesh);

    // 3D Brass Degree Tick Markers along the graduated arc
    const tickMajorGeo = makeRoundedBox(0.008 * S, 0.032 * S, 0.008 * S, 0.002 * S, 2, 2.4);
    const tickMinorGeo = makeRoundedBox(0.005 * S, 0.020 * S, 0.007 * S, 0.0015 * S, 2, 2.4);
    for (let deg = -30; deg <= 30; deg += 5) {
        const rad = (deg * Math.PI) / 180;
        const isMajor = deg % 15 === 0;
        const tick = makeMesh(`sextant_scale_tick_${deg + 30}`, isMajor ? tickMajorGeo : tickMinorGeo, matBrass);
        tick.position.set(Math.sin(rad) * L.rArc, L.apexY - Math.cos(rad) * L.rArc, L.frameDepth * 0.5 + 0.011 * S);
        tick.rotation.z = rad;
        animGroup.add(tick);
    }
    tickMajorGeo.dispose();
    tickMinorGeo.dispose();

    // Inner secondary brace arc (upper lattice bridge)
    const innerBridgeR = L.rArc * 0.62;
    const innerBridgeGeo = makeBeveledExtrude(
        makeArcPolygon(innerBridgeR - 0.018 * S, innerBridgeR + 0.018 * S, L.armHalfRad * 1.02, 12),
        L.frameDepth * 0.78,
        0.005 * S,
        { axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S }
    );
    const innerBridge = makeMesh('sextant_inner_brace_arc', innerBridgeGeo, matFrame);
    innerBridge.position.set(0, L.apexY, 0);
    animGroup.add(innerBridge);

    // Apex Hub Drum (watertight lathe)
    const hubGeo = makeLatheProfile([
        [0, -L.frameDepth * 0.68],
        [L.rHub * 0.92, -L.frameDepth * 0.68],
        [L.rHub, -L.frameDepth * 0.48],
        [L.rHub, L.frameDepth * 0.48],
        [L.rHub * 0.88, L.frameDepth * 0.65],
        [0, L.frameDepth * 0.65]
    ], 18);
    hubGeo.rotateX(Math.PI * 0.5);
    const apexHub = markNamedPart(makeMesh('sextant_apex_hub', hubGeo, matBrass));
    apexHub.position.set(0, L.apexY, 0);
    animGroup.add(apexHub);

    // Radial Left & Right A-Frame Arms + Internal Lattice Struts
    const leftTip = [-Math.sin(L.armHalfRad) * L.rArc, L.apexY - Math.cos(L.armHalfRad) * L.rArc, 0];
    const rightTip = [Math.sin(L.armHalfRad) * L.rArc, L.apexY - Math.cos(L.armHalfRad) * L.rArc, 0];
    const centerArcPt = [0, L.apexY - L.rArc, 0];
    const apexPt = [0, L.apexY, 0];
    const midLeftPt = [-Math.sin(L.armHalfRad) * innerBridgeR, L.apexY - Math.cos(L.armHalfRad) * innerBridgeR, 0];
    const midRightPt = [Math.sin(L.armHalfRad) * innerBridgeR, L.apexY - Math.cos(L.armHalfRad) * innerBridgeR, 0];
    const midCenterPt = [0, L.apexY - innerBridgeR, 0];

    makeStrutBetween('sextant_frame_arm_l', apexPt, leftTip, [0.022 * S, 0.019 * S], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween('sextant_frame_arm_r', apexPt, rightTip, [0.022 * S, 0.019 * S], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween('sextant_frame_strut_c', midCenterPt, centerArcPt, [0.014 * S, 0.014 * S], matFrame, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('sextant_frame_diag_l', midCenterPt, leftTip, [0.012 * S, 0.012 * S], matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('sextant_frame_diag_r', midCenterPt, rightTip, [0.012 * S, 0.012 * S], matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

    // Rivet bosses at frame junctions
    const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const [idx, pt] of [leftTip, rightTip, midLeftPt, midRightPt, midCenterPt].entries()) {
        for (const sz of [-1, 1]) {
            const riv = makeMesh(`sextant_frame_rivet_${idx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(pt[0], pt[1], sz * (L.frameDepth * 0.5 + 0.002 * S));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 2. Celestial Meridian Core (Upper Triangle Gimbal Centerpiece with idleMotion)
    const coreY = L.apexY - innerBridgeR * 0.56;
    makeStrutBetween('sextant_core_pin_top', [0, L.apexY - L.rHub * 0.7, 0], [0, coreY + L.rCore * 1.15, 0], [0.008 * S, 0.008 * S], matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('sextant_core_pin_bot', [0, coreY - L.rCore * 1.15, 0], midCenterPt, [0.008 * S, 0.008 * S], matBrass, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

    const coreRing = makeMesh('sextant_core_gimbal_ring', new THREE.TorusGeometry(L.rCore * 1.12, 0.009 * S, 8, 22), matBrass);
    coreRing.position.set(0, coreY, 0);
    animGroup.add(coreRing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('sextant_celestial_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.72, 0))), matGlow, false);
    const coreBand = makeMesh('sextant_celestial_band', new THREE.TorusGeometry(L.rCore * 0.88, 0.007 * S, 8, 20), matSilver);
    coreBand.rotation.x = Math.PI * 0.35;
    corePivot.add(coreGem, coreBand);

    // 3. Articulated Index Arm Assembly (index_arm_pivot -> index_arm_offset)
    const indexArmPivot = markNamedPart(mountPivotAtLocal('index_arm_pivot', animGroup, [0, L.apexY, L.frameDepth * 0.5 + 0.020 * S], {
        role: 'hinge_mechanism', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-30, 30] }
    }));
    const indexArmOffset = makeOffsetGroup(indexArmPivot, 'index_arm_offset', { rot: [0, 0, L.indexPreviewRad] });

    const armBar = markNamedPart(makeMesh('sextant_index_arm_bar', makeRoundedBox(0.056 * S, L.rArc + 0.04 * S, 0.020 * S, 0.006 * S, 2, roleProfile.smoothness, 0.82), matBrass));
    armBar.position.set(0, -L.rArc * 0.5, 0);
    indexArmOffset.add(armBar);

    // Index Mirror Assembly at Top of Index Arm
    const mirrorCapGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.72, 0], [L.rHub * 0.76, 0.016 * S], [L.rHub * 0.62, 0.026 * S], [0, 0.026 * S]
    ], 16);
    mirrorCapGeo.rotateX(Math.PI * 0.5);
    const indexCap = makeMesh('sextant_index_pivot_cap', mirrorCapGeo, matBrass);
    indexCap.position.set(0, 0, 0.008 * S);
    const indexMirrorFrame = markNamedPart(makeMesh('sextant_index_mirror_frame', makeRoundedBox(0.088 * S, 0.026 * S, 0.072 * S, 0.006 * S, 2, 2.5), matFrame));
    indexMirrorFrame.position.set(0, 0.008 * S, 0.050 * S);
    const indexMirrorGlass = makeMesh('sextant_index_mirror_glass', makeRoundedBox(0.072 * S, 0.008 * S, 0.056 * S, 0.002 * S, 2, 2.5), matMirror);
    indexMirrorGlass.position.set(0, -0.004 * S, 0.052 * S);
    indexArmOffset.add(indexCap, indexMirrorFrame, indexMirrorGlass);

    // Vernier Readout Shoe, Micrometer Drum & Lamp at Bottom of Index Arm
    const shoeY = -L.rArc;
    const vernierShoe = markNamedPart(makeMesh('sextant_vernier_shoe', makeRoundedBox(0.145 * S, L.limbW * 1.18, 0.036 * S, 0.009 * S, 2, roleProfile.smoothness), matBrass));
    vernierShoe.position.set(0, shoeY, 0.008 * S);
    const vernierBezel = makeMesh('sextant_vernier_bezel', makeRecessedPanel(0.102 * S, 0.058 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S), matFrame);
    vernierBezel.position.set(0, shoeY, 0.024 * S);
    indexArmOffset.add(vernierShoe, vernierBezel);

    const matVernierDecal = makeCanvasDecal('mat_vernier_readout_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = '#E8F2FA';
        ctx2d.lineWidth = 3;
        for (let i = 0; i <= 10; i++) {
            const x = 28 + (i / 10) * (w - 56);
            const th = i % 5 === 0 ? 34 : 20;
            ctx2d.beginPath();
            ctx2d.moveTo(x, 18);
            ctx2d.lineTo(x, 18 + th);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText("42° 15' N", w * 0.5, h * 0.78, w - 36);
    }, {
        width: 256, height: 128,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('sextant_vernier_face', vernierShoe, matVernierDecal, [0.088 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.014 * S, parent: indexArmOffset
    });

    // Knurled Micrometer Drum on right side of Vernier Shoe
    const drumGeo = makeLatheProfile([
        [0, 0], [L.rDrum * 0.65, 0], [L.rDrum * 0.65, 0.018 * S],
        [L.rDrum, 0.022 * S], [L.rDrum, 0.072 * S],
        [L.rDrum * 0.85, 0.078 * S], [0, 0.078 * S]
    ], 16);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const microDrum = markNamedPart(makeMesh('sextant_micrometer_drum', drumGeo, matSilver));
    microDrum.position.set(0.068 * S, shoeY - 0.028 * S, 0.012 * S);
    const clampLever = makeMesh('sextant_vernier_clamp', makeRoundedBox(0.032 * S, 0.046 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass);
    clampLever.position.set(-0.062 * S, shoeY - 0.038 * S, 0.006 * S);
    const readingLamp = makeMesh('sextant_vernier_lamp', new THREE.SphereGeometry(0.012 * S, 10, 8), matGlow, false);
    readingLamp.position.set(0, shoeY + L.limbW * 0.52, 0.026 * S);
    indexArmOffset.add(microDrum, clampLever, readingLamp);

    // Optional Vernier Magnifier Loupe (coupled to hasShadeFilters)
    if (hasShadeFilters) {
        const loupeArm = makeStrutBetween('sextant_loupe_arm', [-0.056 * S, shoeY + 0.038 * S, 0.018 * S], [-0.018 * S, shoeY + 0.032 * S, 0.074 * S], [0.006 * S, 0.006 * S], matBrass, { embed: 0.008 * S, radialSeg: 8, parent: indexArmOffset });
        const loupeRing = makeMesh('sextant_loupe_bezel', new THREE.TorusGeometry(0.030 * S, 0.006 * S, 8, 18), matBrass);
        loupeRing.position.set(-0.006 * S, shoeY + 0.022 * S, 0.082 * S);
        loupeRing.rotation.set(0.28, 0.22, 0);
        const loupeLensGeo = makeLatheProfile([[0, -0.003 * S], [0.026 * S, -0.002 * S], [0.026 * S, 0.002 * S], [0, 0.003 * S]], 14);
        loupeLensGeo.rotateX(Math.PI * 0.5);
        const loupeLens = makeMesh('sextant_loupe_lens', loupeLensGeo, matGlass, false);
        loupeLens.position.copy(loupeRing.position);
        loupeLens.rotation.copy(loupeRing.rotation);
        indexArmOffset.add(loupeArm, loupeRing, loupeLens);
    }

    // 4. Optical Telescope Assembly (Right Limb -> Aimed Left at Horizon Mirror)
    const opticY = L.apexY - L.rArc * 0.52 * Math.cos(L.armHalfRad);
    const opticX = L.rArc * 0.52 * Math.sin(L.armHalfRad);
    const opticZ = L.frameDepth * 0.5 + 0.062 * S;

    makeStrutBetween('sextant_scope_post_a', [opticX, opticY + 0.016 * S, 0], [opticX, opticY, opticZ], [0.014 * S, 0.012 * S], matBrass, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    const scopeCollar = makeMesh('sextant_scope_collar', new THREE.TorusGeometry(L.rTube * 1.14, 0.012 * S, 10, 20), matBrass);
    scopeCollar.rotation.y = Math.PI * 0.5;
    scopeCollar.position.set(opticX, opticY, opticZ);
    animGroup.add(scopeCollar);

    const scopeGeo = makeLatheProfile([
        [0, 0],
        [L.rTube * 0.62, 0],
        [L.rTube * 0.68, 0.024 * S],
        [L.rTube * 0.56, 0.032 * S],
        [L.rTube * 0.56, 0.082 * S],
        [L.rTube * 0.88, 0.092 * S],
        [L.rTube * 0.88, 0.132 * S],
        [L.rTube * 1.02, 0.140 * S],
        [L.rTube * 1.02, 0.248 * S],
        [L.rTube * 1.18, 0.262 * S],
        [L.rTube * 1.18, L.tubeLen],
        [0, L.tubeLen]
    ], 20);
    scopeGeo.rotateZ(Math.PI * 0.5); // +Y -> -X (eyepiece right, objective points left)
    const telescope = markNamedPart(makeMesh('sextant_telescope_barrel', scopeGeo, matBrass));
    telescope.position.set(opticX + 0.145 * S, opticY, opticZ);
    animGroup.add(telescope);

    const eyeCupGeo = makeLatheProfile([
        [0, 0], [L.rTube * 0.72, 0], [L.rTube * 0.74, 0.022 * S], [L.rTube * 0.60, 0.026 * S], [0, 0.026 * S]
    ], 16);
    eyeCupGeo.rotateZ(-Math.PI * 0.5);
    const eyeCup = makeMesh('sextant_eyepiece_cup', eyeCupGeo, matVelvet);
    eyeCup.position.set(opticX + 0.140 * S, opticY, opticZ);
    const objLensGeo = makeLatheProfile([[0, 0], [L.rTube * 0.96, 0], [L.rTube * 0.96, 0.010 * S], [0, 0.014 * S]], 16);
    objLensGeo.rotateZ(Math.PI * 0.5);
    const objLens = makeMesh('sextant_objective_lens', objLensGeo, matGlass, false);
    objLens.position.set(opticX + 0.145 * S - L.tubeLen + 0.004 * S, opticY, opticZ);
    const focusRing = makeMesh('sextant_focus_ring', new THREE.TorusGeometry(L.rTube * 0.92, 0.009 * S, 8, 20), matSilver);
    focusRing.rotation.y = Math.PI * 0.5;
    focusRing.position.set(opticX + 0.036 * S, opticY, opticZ);
    animGroup.add(eyeCup, objLens, focusRing);

    // 5. Horizon Mirror Assembly (Left Limb, Directly Opposite Telescope)
    const horizonX = -opticX;
    makeStrutBetween('sextant_horizon_post', [horizonX, opticY + 0.014 * S, 0], [horizonX, opticY, opticZ], [0.014 * S, 0.012 * S], matBrass, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    const horizonRing = markNamedPart(makeMesh('sextant_horizon_housing', new THREE.TorusGeometry(L.rTube * 1.12, 0.013 * S, 10, 20), matFrame));
    horizonRing.rotation.y = Math.PI * 0.36;
    horizonRing.position.set(horizonX, opticY, opticZ);
    const horizonMirror = makeMesh('sextant_horizon_mirror_half', makeRoundedBox(0.010 * S, L.rTube * 1.85, L.rTube * 0.96, 0.002 * S, 2, 2.4), matMirror);
    horizonMirror.position.set(horizonX, opticY, opticZ - L.rTube * 0.42);
    horizonMirror.rotation.y = -Math.PI * 0.14;
    const horizonClear = makeMesh('sextant_horizon_glass_half', makeRoundedBox(0.008 * S, L.rTube * 1.85, L.rTube * 0.92, 0.002 * S, 2, 2.4), matGlass, false);
    horizonClear.position.set(horizonX, opticY, opticZ + L.rTube * 0.44);
    horizonClear.rotation.y = -Math.PI * 0.14;
    animGroup.add(horizonRing, horizonMirror, horizonClear);

    // 6. Articulated Sun-Shade Filter Bank (shade_filter_pivot, when hasShadeFilters is true)
    if (hasShadeFilters) {
        const shadeX = horizonX * 0.52;
        const shadeY = opticY + 0.068 * S;
        const shadeZ = L.frameDepth * 0.5 + 0.048 * S;
        makeStrutBetween('sextant_shade_mount', [shadeX, shadeY - 0.02 * S, 0], [shadeX, shadeY, shadeZ], [0.011 * S, 0.011 * S], matBrass, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

        const shadePivot = markNamedPart(mountPivotAtLocal('shade_filter_pivot', animGroup, [shadeX, shadeY, shadeZ], {
            role: 'hinge_mechanism', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-85, 15] }
        }));
        const shadeOffset = makeOffsetGroup(shadePivot, 'shade_filter_offset', { rot: [0, -0.22, 0] });

        const filterMats = [matFilterAmber, matFilterRuby, matFilterEmerald];
        for (const [i, fMat] of filterMats.entries()) {
            const fx = (i - 1) * 0.032 * S;
            const fz = i * 0.012 * S;
            const bezel = makeMesh(`sextant_shade_bezel_${i}`, new THREE.TorusGeometry(L.rFilter, 0.006 * S, 8, 18), matBrass);
            bezel.position.set(fx, 0.022 * S, fz);
            bezel.rotation.y = Math.PI * 0.16;
            const fGlassGeo = makeLatheProfile([[0, -0.0025 * S], [L.rFilter * 0.88, -0.0025 * S], [L.rFilter * 0.88, 0.0025 * S], [0, 0.0025 * S]], 14);
            fGlassGeo.rotateX(Math.PI * 0.5);
            const fGlass = makeMesh(`sextant_shade_glass_${i}`, fGlassGeo, fMat, false);
            fGlass.position.copy(bezel.position);
            fGlass.rotation.copy(bezel.rotation);
            shadeOffset.add(bezel, fGlass);
        }
    }

    // 7. Rear Carved Walnut Grip Handle & Compass Medallion (Back-3/4 Hero Polish)
    const gripTopY = L.apexY - L.rArc * 0.34;
    const gripBotY = L.apexY - L.rArc * 0.78;
    const gripZ = -(L.frameDepth * 0.5 + 0.092 * S);
    const gripPts = [
        [0, gripTopY, -(L.frameDepth * 0.5)],
        [0, gripTopY - 0.02 * S, gripZ],
        [0, (gripTopY + gripBotY) * 0.5, gripZ - 0.018 * S],
        [0, gripBotY + 0.02 * S, gripZ],
        [0, gripBotY, -(L.frameDepth * 0.5)]
    ];
    const gripMesh = markNamedPart(makeMesh('sextant_rear_handle', makeTaperedTube(gripPts, [0.016 * S, 0.026 * S, 0.030 * S, 0.026 * S, 0.016 * S], 18, 12, { widthHint: [1, 0, 0] }), matWood));
    const gripCapTop = makeMesh('sextant_handle_ferrule_top', makeRoundedBox(0.046 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.5), matBrass);
    gripCapTop.position.set(0, gripTopY, -(L.frameDepth * 0.5 + 0.014 * S));
    const gripCapBot = makeMesh('sextant_handle_ferrule_bot', makeRoundedBox(0.046 * S, 0.032 * S, 0.036 * S, 0.008 * S, 2, 2.5), matBrass);
    gripCapBot.position.set(0, gripBotY, -(L.frameDepth * 0.5 + 0.014 * S));
    animGroup.add(gripMesh, gripCapTop, gripCapBot);

    // Rear Pocket Compass Medallion on Apex Hub Back (-Z)
    const compassMat = makeCanvasDecal('mat_rear_compass_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx2d.fillStyle = '#181E28';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - rad * 0.72);
        ctx2d.lineTo(cx + rad * 0.16, cy);
        ctx2d.lineTo(cx, cy + rad * 0.72);
        ctx2d.lineTo(cx - rad * 0.16, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('N', cx, cy - rad * 0.74, 48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('sextant_rear_compass', apexHub, compassMat, [L.rHub * 1.56, L.rHub * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 8. Display Plinth & Brass Cradle (when hasDisplayStand is true) OR Brass Leveling Feet
    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('sextant_display_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matWood));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        const velvetPad = makeMesh('sextant_plinth_velvet', makeRoundedBox(L.plinthW - 0.08 * S, 0.016 * S, L.plinthD - 0.08 * S, 0.006 * S, 2, 2.5), matVelvet);
        velvetPad.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(plinth, velvetPad);

        const footGeo = makeRoundedBox(0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`sextant_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Twin Brass Cradle Stanchions supporting the curved limb arc
        const cradleRad = (21 * Math.PI) / 180;
        for (const sx of [-1, 1]) {
            const cx = sx * Math.sin(cradleRad) * L.rArc;
            const cy = L.apexY - Math.cos(cradleRad) * L.rArc - L.limbW * 0.42;
            makeStrutBetween(`sextant_cradle_post_${sx > 0 ? 'l' : 'r'}`, [cx, L.plinthH - 0.008 * S, 0], [cx, cy + 0.012 * S, 0], [0.022 * S, 0.016 * S], matBrass, { embed: 0.014 * S, radialSeg: 12, parent: animGroup });
            const saddle = makeMesh(`sextant_cradle_saddle_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.056 * S, 0.032 * S, L.frameDepth + 0.024 * S, 0.008 * S, 2, 2.5), matBrass);
            saddle.position.set(cx, cy, 0);
            saddle.rotation.z = sx * cradleRad;
            animGroup.add(saddle);
        }

        // Front Engraved Brass Spec Plaque mounted cleanly on Plinth +Z face
        const plaqueHousing = markNamedPart(makeMesh('sextant_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.034 * S, 0.010 * S, 2, 2.6), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_sextant_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.plaqueBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5E6C8';
            ctx2d.font = 'bold 38px serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('NAUTICAL SEXTANT', w * 0.5, h * 0.48, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('60° ARC · CELESTIAL OPTICS', w * 0.5, h * 0.78, w - 48);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('sextant_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        // Standalone Brass Leveling Feet for direct tabletop display
        const footRad = (24 * Math.PI) / 180;
        for (const sx of [-1, 1]) {
            const fx = sx * Math.sin(footRad) * (L.rArc + L.limbW * 0.36);
            const fy = L.apexY - Math.cos(footRad) * (L.rArc + L.limbW * 0.36);
            makeStrutBetween(`sextant_field_foot_${sx > 0 ? 'l' : 'r'}`, [fx, fy + 0.014 * S, 0], [fx, L.limbBotY - 0.032 * S, 0], [0.016 * S, 0.022 * S], matBrass, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
        }
        makeStrutBetween('sextant_field_foot_rear', [0, gripBotY, gripZ], [0, L.limbBotY - 0.032 * S, gripZ], [0.015 * S, 0.022 * S], matBrass, { embed: 0.012 * S, radialSeg: 10, parent: animGroup });
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.apexY + L.rHub + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', animGroup, [0, (gripTopY + gripBotY) * 0.5, gripZ], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_sextant_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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