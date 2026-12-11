// Asset: circle_tool | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Precision 3D vector circle tool icon with rotating radius arm, Bézier anchor nodes, and protractor caliper arc.
export const meta = {
    id: 'circle_tool',
    name: 'Precision Circle Tool',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'vector_tool'],
    sceneTags: ['ui', 'icon', 'circle', 'tool', 'drafting', 'vector', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'studio_coral', 'artisan_brass', 'mint_glass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.02 },
        hasBezierHandles: { type: 'boolean', group: 'structure', default: true },
        hasProtractorArc: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Circle Tool', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, hasBezierHandles: true, hasProtractorArc: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Mint Ring', values: { colorway: 'mint_glass', accentColor: '', extrudeDepth: 0.14, hasBezierHandles: false, hasProtractorArc: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brass Caliper', values: { colorway: 'artisan_brass', accentColor: '', extrudeDepth: 0.26, hasBezierHandles: true, hasProtractorArc: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Mode', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.20, hasBezierHandles: true, hasProtractorArc: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Studio Coral Vector', values: { colorway: 'studio_coral', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasBezierHandles: true, hasProtractorArc: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pen_tool_icon', 'square_frame_tool', 'eyedropper_tool', 'ruler_protractor_tool'],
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

    const colorway = pick(options.colorway, ['saas_cobalt', 'studio_coral', 'artisan_brass', 'mint_glass'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasBezierHandles = options.hasBezierHandles !== undefined ? Boolean(options.hasBezierHandles) : true;
    const hasProtractorArc = options.hasProtractorArc !== undefined ? Boolean(options.hasProtractorArc) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasBezierHandles, hasProtractorArc, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { frame: '#E4ECF5', metal: '#2F6FD6', dark: '#3A414A', plinth: '#242A34', glow: '#00E5FF', glass: '#8FD3F4' },
        studio_coral: { frame: '#FFF6E5', metal: '#C93B4B', dark: '#3F353B', plinth: '#2A2328', glow: '#FF9E2C', glass: '#FFB5A7' },
        artisan_brass: { frame: '#F2E8DC', metal: '#D4A24C', dark: '#463C32', plinth: '#2B241E', glow: '#FF9E2C', glass: '#E2C285' },
        mint_glass: { frame: '#E8F6F2', metal: '#3B8C5A', dark: '#334047', plinth: '#232E34', glow: '#3FB950', glass: '#9CE5C4' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        stemH: 0.19 * S,
        rOuter: 0.37 * S,
        rInner: 0.255 * S,
        rMid: 0.312 * S,
        rHub: 0.095 * S,
        rArc: 0.455 * S,
        ringD: extrudeDepth * S,
        circleY: (0.15 + 0.19 + 0.37) * S
    });

    const matFrame = makeMat('mat_circle_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.10, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_circle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_circle_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.52, metalness: 0.36, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_circle_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_circle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_circle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_circle_frame) matByName.mat_circle_frame.color.set(p.frame);
        if (matByName.mat_circle_metal) matByName.mat_circle_metal.color.set(p.metal);
        if (matByName.mat_circle_dark) matByName.mat_circle_dark.color.set(p.dark);
        if (matByName.mat_circle_plinth) matByName.mat_circle_plinth.color.set(p.plinth);
        if (matByName.mat_circle_glass) matByName.mat_circle_glass.color.set(p.glass);
        if (matByName.mat_circle_glow) {
            matByName.mat_circle_glow.color.set(g);
            setDayEmissive(matByName.mat_circle_glow, g, 0.35);
            setNightEmissive(matByName.mat_circle_glow, g, 1.45);
        }
    });

    // 1. Sculpted Studio Plinth, Feet & Telemetry Plaque
    const plinth = markNamedPart(makeMesh(
        'circle_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthDeck = makeMesh(
        'circle_plinth_deck',
        makeRoundedBox(L.plinthW * 0.86, 0.026 * S, L.plinthD * 0.84, 0.010 * S, 2, roleProfile.smoothness),
        matDark
    );
    plinthDeck.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.105 * S, 0.026 * S, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`circle_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'circle_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_circle_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        ctx2d.arc(64, h * 0.5, 32, 0, Math.PI * 2);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(64, h * 0.5, 7, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CIRCLE TOOL', 120, h * 0.40, w - 150);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('R:360°  VECTOR', 120, h * 0.72, w - 150);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('circle_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Central Support Stem & Collars
    const stemShaft = markNamedPart(makeMesh(
        'circle_stem_shaft',
        makeRoundedBox(0.115 * S, L.stemH + 0.04 * S, 0.115 * S, 0.024 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    stemShaft.position.set(0, L.plinthH + L.stemH * 0.5, 0);
    animGroup.add(stemShaft);

    const collarGeo = makeRoundedBox(0.19 * S, 0.032 * S, 0.18 * S, 0.012 * S, 2, roleProfile.smoothness);
    const stemCollarBot = makeMesh('circle_stem_collar_bot', collarGeo, matFrame);
    stemCollarBot.position.set(0, L.plinthH + 0.026 * S, 0);
    const stemCollarTop = makeMesh('circle_stem_collar_top', collarGeo, matFrame);
    stemCollarTop.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
    animGroup.add(stemCollarBot, stemCollarTop);
    collarGeo.dispose();

    // 3. Hero Beveled Circle Ring (3-Layer Sandwich with Front & Rear Detail)
    const ringSeg = 36;
    const outerPts = [];
    const innerPts = [];
    for (let i = 0; i < ringSeg; i++) {
        const aOuter = (i / ringSeg) * Math.PI * 2;
        outerPts.push([Math.cos(aOuter) * L.rOuter, Math.sin(aOuter) * L.rOuter]);
        const aInner = -(i / ringSeg) * Math.PI * 2;
        innerPts.push([Math.cos(aInner) * L.rInner, Math.sin(aInner) * L.rInner]);
    }
    const ringGeo = makeBeveledExtrude(outerPts, L.ringD, 0.020 * S, {
        holes: [innerPts], bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
    });
    const ringMesh = markNamedPart(makeMesh('circle_ring_body', ringGeo, matFrame));
    ringMesh.position.set(0, L.circleY, 0);
    animGroup.add(ringMesh);

    const innerBezelGeo = new THREE.TorusGeometry(L.rInner + 0.008 * S, 0.018 * S, 10, 32);
    const innerBezel = makeMesh('circle_ring_inner_bezel', innerBezelGeo, matMetal);
    innerBezel.position.set(0, L.circleY, 0);
    animGroup.add(innerBezel);

    const glassLensGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rInner * 0.94, -0.014 * S],
        [L.rInner * 0.96, 0],
        [L.rInner * 0.94, 0.014 * S],
        [0, 0.014 * S]
    ], 28);
    const glassLens = makeMesh('circle_inner_glass_lens', glassLensGeo, matGlass, false);
    glassLens.rotation.x = Math.PI * 0.5;
    glassLens.position.set(0, L.circleY, 0);
    animGroup.add(glassLens);

    // Rear structural calibration bridge & vent (prevents flat back 3/4)
    const rearSpine = makeMesh(
        'circle_rear_spine',
        makeRoundedBox(L.rInner * 2.15, 0.088 * S, 0.044 * S, 0.014 * S, 2, roleProfile.smoothness),
        matDark
    );
    rearSpine.position.set(0, L.circleY, -(L.ringD * 0.5 + 0.010 * S));
    animGroup.add(rearSpine);

    const rearVent = makeMesh(
        'circle_rear_vent',
        makeRecessedPanel(0.24 * S, 0.14 * S, 0.036 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matPlinth
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.circleY, -(L.ringD * 0.5 + 0.032 * S));
    animGroup.add(rearVent);

    // 4 Cardinal index pips (front) + 4 rear calibration bolts
    const pipGeo = makeRoundedBox(0.030 * S, 0.056 * S, 0.024 * S, 0.006 * S, 2, roleProfile.smoothness);
    const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const cx = Math.cos(ang) * L.rMid;
        const cy = L.circleY + Math.sin(ang) * L.rMid;

        const pip = makeMesh(`circle_cardinal_pip_${i}`, pipGeo, matMetal);
        pip.position.set(cx, cy, L.ringD * 0.5 + 0.018 * S);
        pip.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(pip);

        const bolt = makeMesh(`circle_rear_bolt_${i}`, boltGeo, matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(cx, cy, -(L.ringD * 0.5 + 0.016 * S));
        animGroup.add(bolt);
    }
    pipGeo.dispose();
    boltGeo.dispose();

    // 4. Center Origin Hub & Glowing Core Pivot
    const hubGeo = makeLatheProfile([
        [0, -0.058 * S],
        [L.rHub * 0.92, -0.058 * S],
        [L.rHub, -0.036 * S],
        [L.rHub, 0.036 * S],
        [L.rHub * 0.84, 0.052 * S],
        [0, 0.052 * S]
    ], 24);
    const centerHub = markNamedPart(makeMesh('circle_center_hub', hubGeo, matDark));
    centerHub.rotation.x = Math.PI * 0.5;
    centerHub.position.set(0, L.circleY, 0);
    animGroup.add(centerHub);

    const hubCollar = makeMesh('circle_center_hub_collar', new THREE.TorusGeometry(L.rHub * 0.88, 0.016 * S, 8, 24), matMetal);
    hubCollar.position.set(0, L.circleY, 0.044 * S);
    animGroup.add(hubCollar);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.circleY, 0.068 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
    }));
    const coreGem = makeMesh('circle_origin_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0))), matGlow, false);
    corePivot.add(coreGem);

    // 5. Rotating Radius Sweep Arm & Drafting Stylus Node (ring_1_pivot)
    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.circleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const armOffset = makeOffsetGroup(ring1Pivot, 'radius_arm_offset', { rot: [0, 0, 0.66] });

    const armZ = L.ringD * 0.5 + 0.024 * S;
    const radiusArm = makeStrutBetween(
        'circle_radius_arm',
        [0, 0, armZ],
        [L.rMid, 0, armZ],
        [0.022 * S, 0.017 * S],
        matMetal,
        { embedA: 0.025 * S, embedB: 0.020 * S, radialSeg: 10, parent: armOffset }
    );
    markNamedPart(radiusArm);

    const stylusCollarGeo = makeLatheProfile([
        [0, -0.028 * S],
        [0.044 * S, -0.028 * S],
        [0.050 * S, 0],
        [0.042 * S, 0.036 * S],
        [0.026 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 18);
    const stylusCollar = makeMesh('circle_radius_stylus_collar', stylusCollarGeo, matDark);
    stylusCollar.rotation.x = Math.PI * 0.5;
    stylusCollar.position.set(L.rMid, 0, armZ);
    armOffset.add(stylusCollar);

    const stylusTip = makeMesh('circle_radius_stylus_tip', new THREE.SphereGeometry(0.030 * S, 12, 10), matGlow, false);
    stylusTip.position.set(L.rMid, 0, armZ + 0.046 * S);
    armOffset.add(stylusTip);

    const radiusHubCap = makeMesh('circle_radius_hub_cap', makeRoundedBox(0.058 * S, 0.058 * S, 0.030 * S, 0.012 * S, 2, roleProfile.smoothness), matFrame);
    radiusHubCap.position.set(L.rMid * 0.5, 0, armZ + 0.010 * S);
    armOffset.add(radiusHubCap);

    // 6. Structure Knob 1: Vector Bézier Anchor Nodes & Tangent Handle Bar
    if (hasBezierHandles) {
        const nodeGeo = makeRoundedBox(0.092 * S, 0.092 * S, 0.072 * S, 0.020 * S, 2, roleProfile.smoothness);
        const coreNodeGeo = makeRoundedBox(0.044 * S, 0.044 * S, 0.082 * S, 0.008 * S, 2, roleProfile.smoothness);
        const dirs = [
            { tag: 'top', x: 0, y: 1 },
            { tag: 'right', x: 1, y: 0 },
            { tag: 'left', x: -1, y: 0 }
        ];
        for (const d of dirs) {
            const nx = d.x * (L.rOuter + 0.024 * S);
            const ny = L.circleY + d.y * (L.rOuter + 0.024 * S);
            const nodeMesh = markNamedPart(makeMesh(`circle_bezier_node_${d.tag}`, nodeGeo, matFrame));
            nodeMesh.position.set(nx, ny, 0);
            animGroup.add(nodeMesh);

            const nodeCore = makeMesh(`circle_bezier_core_${d.tag}`, coreNodeGeo, matMetal);
            nodeCore.position.set(nx, ny, 0);
            animGroup.add(nodeCore);
        }
        nodeGeo.dispose();
        coreNodeGeo.dispose();

        // Tangent Bézier handle bar mounted on the active radius stylus node
        const tangentHalfLen = 0.18 * S;
        const tangentBar = makeStrutBetween(
            'circle_tangent_bar',
            [L.rMid, -tangentHalfLen, armZ + 0.018 * S],
            [L.rMid, tangentHalfLen, armZ + 0.018 * S],
            [0.012 * S, 0.012 * S],
            matFrame,
            { embed: 0.012 * S, radialSeg: 8, parent: armOffset }
        );
        markNamedPart(tangentBar);

        const capGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
        for (const sy of [-1, 1]) {
            const cap = makeMesh(`circle_tangent_cap_${sy > 0 ? 'top' : 'bot'}`, capGeo, matGlow, false);
            cap.position.set(L.rMid, sy * tangentHalfLen, armZ + 0.018 * S);
            armOffset.add(cap);
        }
        capGeo.dispose();
    }

    // 7. Structure Knob 2: Outer Protractor Caliper Arc & Vernier Brackets
    if (hasProtractorArc) {
        const arcPts = [];
        const arcSegs = 20;
        const startDeg = 22;
        const endDeg = 158;
        for (let i = 0; i <= arcSegs; i++) {
            const deg = startDeg + (endDeg - startDeg) * (i / arcSegs);
            const rad = (deg * Math.PI) / 180;
            arcPts.push([Math.cos(rad) * L.rArc, L.circleY + Math.sin(rad) * L.rArc, 0]);
        }
        const arcGeo = makeTaperedTube(arcPts, 0.026 * S, 24, 10, {
            profile: 'strap', aspect: 0.55, widthHint: [0, 0, 1]
        });
        const protractorArc = markNamedPart(makeMesh('circle_protractor_arc', arcGeo, matMetal));
        animGroup.add(protractorArc);

        const endStopGeo = makeRoundedBox(0.058 * S, 0.058 * S, 0.072 * S, 0.012 * S, 2, roleProfile.smoothness);
        for (const [idx, deg] of [startDeg, endDeg].entries()) {
            const rad = (deg * Math.PI) / 180;
            const pInner = [Math.cos(rad) * (L.rOuter - 0.015 * S), L.circleY + Math.sin(rad) * (L.rOuter - 0.015 * S), 0];
            const pOuter = [Math.cos(rad) * L.rArc, L.circleY + Math.sin(rad) * L.rArc, 0];
            makeStrutBetween(
                `circle_caliper_bracket_${idx === 0 ? 'l' : 'r'}`,
                pInner, pOuter, [0.018 * S, 0.016 * S], matDark,
                { embedA: 0.022 * S, embedB: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
            const stop = makeMesh(`circle_caliper_stop_${idx === 0 ? 'l' : 'r'}`, endStopGeo, matDark);
            stop.position.set(pOuter[0], pOuter[1], 0);
            stop.rotation.z = rad;
            animGroup.add(stop);
        }
        endStopGeo.dispose();

        const vernierCrown = makeMesh(
            'circle_vernier_crown',
            makeRoundedBox(0.082 * S, 0.044 * S, 0.078 * S, 0.010 * S, 2, roleProfile.smoothness),
            matFrame
        );
        vernierCrown.position.set(0, L.circleY + L.rArc + 0.014 * S, 0);
        animGroup.add(vernierCrown);
    }

    // 8. Standard Sockets & Colliders
    addSocket('label_anchor', animGroup, [0, L.circleY + L.rArc + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(plinth, { name: 'col_circle_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(ringMesh, { name: 'col_circle_ring', type: 'box', parentNode: animGroup, layer: 'prop' });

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