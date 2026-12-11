// Asset: racing_track_ramp | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8.0m motorsport launch ramp with steel under-truss, chamfered apex kerbs,
// solid launch chevrons, lean tire barriers, and an optional overhead telemetry gantry.

export const meta = {
    id: 'racing_track_ramp',
    name: 'Racing Track Launch Ramp',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'launch_ramp', 'tiling_surface'],
    sceneTags: ['racing', 'track', 'ramp', 'motorsport', 'jump', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apex_motorsport', options: ['apex_motorsport', 'neon_drift', 'desert_rally'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.2, max: 2.4, step: 0.2 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasTireBarriers: { type: 'boolean', group: 'structure', default: true },
        hasBoostGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Apex Launch Ramp',
            values: { colorway: 'apex_motorsport', accentColor: '', rampHeight: 1.8, chevronCount: 4, hasTireBarriers: true, hasBoostGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Jump',
            values: { colorway: 'apex_motorsport', accentColor: '', rampHeight: 1.2, chevronCount: 2, hasTireBarriers: false, hasBoostGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'High Rally Mega-Ramp',
            values: { colorway: 'desert_rally', accentColor: '', rampHeight: 2.4, chevronCount: 6, hasTireBarriers: true, hasBoostGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon Drift Night Jump',
            values: { colorway: 'neon_drift', accentColor: '#00E5FF', rampHeight: 1.8, chevronCount: 5, hasTireBarriers: true, hasBoostGantry: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Rally Ramp',
            values: { colorway: 'desert_rally', accentColor: '#FF9E2C', rampHeight: 2.0, chevronCount: 3, hasTireBarriers: true, hasBoostGantry: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_track_straight', 'racing_track_hairpin', 'racing_pit_gantry', 'racing_gt_supercar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apex_motorsport', 'neon_drift', 'desert_rally'], 'apex_motorsport');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 1.2, 2.4, 1.8);
    const chevronCount = clampInt(options.chevronCount, 2, 6, 4);
    const hasTireBarriers = options.hasTireBarriers !== undefined ? Boolean(options.hasTireBarriers) : true;
    const hasBoostGantry = options.hasBoostGantry !== undefined ? Boolean(options.hasBoostGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, chevronCount, hasTireBarriers, hasBoostGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        apex_motorsport: {
            asphalt: '#2B3038', concrete: '#7D8591', kerbA: '#C93B4B', kerbB: '#F4F6F8',
            chevron: '#F2C94C', steel: '#B8C4D0', darkSteel: '#3A414A', rubber: '#23272E',
            glow: '#FF9E2C', bannerBg: '#1D222B', bannerText: '#FFFFFF'
        },
        neon_drift: {
            asphalt: '#1E232D', concrete: '#3E4654', kerbA: '#FF3B6B', kerbB: '#E2EDF8',
            chevron: '#00E5FF', steel: '#8B98A8', darkSteel: '#2B313C', rubber: '#191D24',
            glow: '#00E5FF', bannerBg: '#131722', bannerText: '#00E5FF'
        },
        desert_rally: {
            asphalt: '#4A433B', concrete: '#9E8C76', kerbA: '#D96B27', kerbB: '#EFE5D4',
            chevron: '#F2B705', steel: '#A8B0B8', darkSteel: '#463F38', rubber: '#262320',
            glow: '#FF9E2C', bannerBg: '#2C251E', bannerText: '#F2C94C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apex_motorsport;
    const glowHex = resolveHex(accentColor, pal.glow);

    const snap = 8.0;
    const halfSnap = snap * 0.5;
    const rampStartZ = -3.15;
    const rampEndZ = halfSnap - 0.02;
    const rampRun = rampEndZ - rampStartZ;
    const slopeRad = Math.atan2(rampHeight, rampRun);
    const slopeLen = Math.hypot(rampRun, rampHeight);

    const L = strictLayout({
        snap,
        halfSnap,
        totalW: 8.0,
        trackW: 6.1,
        curbW: 0.62,
        shoulderW: 0.33,
        deckH: 0.18,
        deckThick: 0.22,
        rampH: rampHeight,
        rampStartZ,
        rampEndZ,
        rampRun,
        slopeRad,
        slopeLen,
        gantryZ: 1.55,
        gantryClearH: 3.05,
        rTire: 0.23,
        rTube: 0.095,
        rBeacon: 0.11,
        smooth: roleProfile.smoothness || 2.5
    });

    const evalRampY = (z) => {
        if (z <= L.rampStartZ) return L.deckH;
        const t = Math.min(1, Math.max(0, (z - L.rampStartZ) / L.rampRun));
        return L.deckH + t * L.rampH;
    };

    const matAsphalt = makeMat('mat_ramp_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_ramp_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03, microTexture: true, microKind: 'stone'
    });
    const matKerbA = makeMat('mat_ramp_kerb_a', 'primary_surface', {
        color: pal.kerbA, roughness: 0.56, metalness: 0.04
    });
    const matKerbB = makeMat('mat_ramp_kerb_b', 'primary_surface', {
        color: pal.kerbB, roughness: 0.58, metalness: 0.04
    });
    const matChevron = makeMat('mat_ramp_chevron', 'primary_surface', {
        color: pal.chevron, roughness: 0.46, metalness: 0.06
    });
    const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkSteel = makeMat('mat_ramp_frame', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_ramp_tire', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ramp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matApronDecal = makeCanvasDecal('mat_ramp_apron_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.chevron;
        ctx.fillRect(24, 24, w - 48, 22);
        ctx.fillRect(24, h - 46, w - 48, 22);
        ctx.fillStyle = '#F4F6F8';
        ctx.font = 'bold 92px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LAUNCH', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02, polygonOffset: true });

    const matGantryDecal = makeCanvasDecal('mat_ramp_gantry_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.bannerBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.kerbA;
        for (let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(20 + i * 28, h);
            ctx.lineTo(42 + i * 28, 0);
            ctx.lineTo(56 + i * 28, 0);
            ctx.lineTo(34 + i * 28, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.bannerText;
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX JUMP', w * 0.56, h * 0.5, w * 0.62);
    }, {
        width: 512, height: 128, roughness: 0.42, metalness: 0.08, transparent: false, polygonOffset: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apex_motorsport;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_asphalt) matByName.mat_ramp_asphalt.color.set(p.asphalt);
        if (matByName.mat_ramp_concrete) matByName.mat_ramp_concrete.color.set(p.concrete);
        if (matByName.mat_ramp_kerb_a) matByName.mat_ramp_kerb_a.color.set(p.kerbA);
        if (matByName.mat_ramp_kerb_b) matByName.mat_ramp_kerb_b.color.set(p.kerbB);
        if (matByName.mat_ramp_chevron) matByName.mat_ramp_chevron.color.set(p.chevron);
        if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
        if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.darkSteel);
        if (matByName.mat_ramp_tire) matByName.mat_ramp_tire.color.set(p.rubber);
        if (matByName.mat_ramp_beacon) {
            matByName.mat_ramp_beacon.color.set(g);
            setDayEmissive(matByName.mat_ramp_beacon, g, 0.25);
            setNightEmissive(matByName.mat_ramp_beacon, g, 1.50);
        }
        if (matByName.mat_ramp_gantry_decal) {
            setDayEmissive(matByName.mat_ramp_gantry_decal, g, 0.08);
            setNightEmissive(matByName.mat_ramp_gantry_decal, g, 0.45);
        }
    });

    // 1. Modular 8.0m Sub-Base Plinth (flush z = ±4.0m mating seam)
    const basePlinth = markNamedPart(makeMesh(
        'ramp_base_plinth',
        makeRoundedBox(L.totalW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    basePlinth.position.set(0, L.deckH * 0.5, 0);
    animGroup.add(basePlinth);

    const entryApron = markNamedPart(makeMesh(
        'ramp_entry_apron',
        makeRoundedBox(L.trackW, 0.04, 1.05, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matAsphalt
    ));
    entryApron.position.set(0, L.deckH - 0.016, -L.halfSnap + 0.525);
    animGroup.add(entryApron);

    mountSurfaceDecal('ramp_apron_stencil', entryApron, matApronDecal, [2.2, 0.72], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, 0.02]
    });

    // 2. Sculpted Sloped Launch Deck (extruded along X so u -> +Z, v -> +Y)
    const topEndY = L.deckH + L.rampH;
    const botEndY = Math.max(L.deckH, topEndY - L.deckThick);
    const rampProfile = [
        [L.rampStartZ, L.deckH - 0.03],
        [L.rampEndZ, botEndY],
        [L.rampEndZ, topEndY],
        [L.rampStartZ, L.deckH]
    ];
    const rampDeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampProfile, L.trackW, 0.014, {
        axis: 'x', bevelSegments: 2, smoothBevel: true
    }));
    const rampDeck = markNamedPart(makeMesh('ramp_launch_deck', rampDeckGeo, matAsphalt));
    animGroup.add(rampDeck);

    // Steel launch lip plate at z = +4.0m
    const lipPlate = markNamedPart(makeMesh(
        'ramp_launch_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trackW + L.curbW * 2, 0.08, 0.14, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
        matSteel
    ));
    lipPlate.position.set(0, topEndY - 0.045, L.halfSnap - 0.07);
    animGroup.add(lipPlate);

    // 3. Structural Steel Under-Truss, Piers & Rear Bulkhead (Back-3/4 Polish)
    const pierZs = [-0.6, 1.65, 3.62];
    const pierXs = [-L.trackW * 0.45, 0, L.trackW * 0.45];
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.08, 0.46, 0.012, 1, L.smooth));

    for (let zi = 0; zi < pierZs.length; zi++) {
        const pz = pierZs[zi];
        const roofY = evalRampY(pz) - L.deckThick * 0.65;
        const pierH = Math.max(0.24, roofY - L.deckH + 0.04);
        for (let xi = 0; xi < pierXs.length; xi++) {
            const px = pierXs[xi];
            const pier = makeMesh(
                `ramp_pier_${zi}_${xi}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.24, pierH, 0.24, 0.014, 1, L.smooth)),
                matDarkSteel
            );
            pier.position.set(px, L.deckH - 0.02 + pierH * 0.5, pz);
            animGroup.add(pier);

            const pad = makeMesh(`ramp_pier_pad_${zi}_${xi}`, footPadGeo, matSteel);
            pad.position.set(px, L.deckH + 0.03, pz);
            animGroup.add(pad);
        }
        // Horizontal tie-beam across rear & mid piers
        if (zi >= 1) {
            const tieY = L.deckH + pierH * 0.68;
            const tieBeam = markNamedPart(makeMesh(
                `ramp_tie_beam_${zi}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.trackW * 0.94, 0.16, 0.16, 0.012, 1, L.smooth)),
                matSteel
            ));
            tieBeam.position.set(0, tieY, pz);
            animGroup.add(tieBeam);
        }
    }
    footPadGeo.dispose();

    // Diagonal steel X-bracing on the rear launch face & outer flanks
    const rearZ = 3.62;
    const rearTopY = evalRampY(rearZ) - L.deckThick * 0.72;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const xOuter = sgn * L.trackW * 0.45;
        makeStrutBetween(`ramp_rear_brace_a_${tag}`, [0, L.deckH + 0.08, rearZ], [xOuter, rearTopY, rearZ], 0.055, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`ramp_rear_brace_b_${tag}`, [xOuter, L.deckH + 0.08, rearZ], [0, rearTopY, rearZ], 0.055, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });

        // Side flank diagonal struts between mid & rear piers
        const midTopY = evalRampY(1.65) - L.deckThick * 0.72;
        makeStrutBetween(`ramp_side_brace_${tag}`, [xOuter, L.deckH + 0.08, 1.65], [xOuter, rearTopY, rearZ], 0.055, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
        makeStrutBetween(`ramp_side_brace_fwd_${tag}`, [xOuter, L.deckH + 0.08, -0.6], [xOuter, midTopY, 1.65], 0.052, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup });
    }

    // Recessed Rear Service Hatch on center rear bulkhead
    const hatchH = Math.min(0.86, Math.max(0.42, rearTopY - L.deckH - 0.18));
    const rearHatch = markNamedPart(makeMesh(
        'ramp_rear_service_hatch',
        makeRecessedPanel(0.92, hatchH, 0.12, 0.08, 0.06, 0.01, { upAxis: '+z' }),
        matDarkSteel
    ));
    rearHatch.position.set(0, L.deckH + hatchH * 0.5 + 0.08, rearZ + 0.09);
    animGroup.add(rearHatch);

    // 4. Solid Raised Launch Chevrons (>= 0.018m thick, no polygonOffset) + Embedded Boost LEDs
    const chevronArmGeo = makeRoundedBox(1.32, 0.022, 0.24, 0.005, 1, L.smooth);
    const ledStripGeo = makeRoundedBox(0.08, 0.024, 0.42, 0.004, 1, L.smooth);
    const chevronStartZ = -2.35;
    const chevronEndZ = 3.15;
    for (let i = 0; i < chevronCount; i++) {
        const t = chevronCount === 1 ? 0.5 : i / (chevronCount - 1);
        const cz = chevronStartZ + t * (chevronEndZ - chevronStartZ);
        const cy = evalRampY(cz);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arm = makeMesh(`ramp_chevron_${i + 1}_${tag}`, chevronArmGeo, matChevron);
            arm.position.set(sgn * 0.54, cy + 0.011, cz);
            arm.rotation.order = 'YXZ';
            arm.rotation.set(-L.slopeRad, sgn * -0.42, 0);
            animGroup.add(arm);

            const led = makeMesh(`ramp_boost_led_${i + 1}_${tag}`, ledStripGeo, matGlow, false);
            led.position.set(sgn * (L.trackW * 0.5 - 0.26), cy + 0.012, cz);
            led.rotation.x = -L.slopeRad;
            animGroup.add(led);
        }
    }
    chevronArmGeo.dispose();
    ledStripGeo.dispose();

    // 5. Left & Right Apex Kerbs, Side Stringers, Entry Drains & Safety Tire Barriers
    const kerbCount = 10;
    const kerbSegLen = (L.slopeLen / kerbCount) - 0.02;
    const kerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, 0.14, kerbSegLen, 0.018, 1, L.smooth));
    const entryKerbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, 0.14, 0.85, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const drainGeo = makeRecessedPanel(0.36, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const tireGeo = new THREE.TorusGeometry(L.rTire, L.rTube, 6, 10);
    const guardPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.66, 0.09, 0.012, 1, L.smooth));
    const guardRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.18, L.slopeLen + 0.82, 0.014, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kerbX = sgn * (L.trackW * 0.5 + L.curbW * 0.48);

        // Flat entry kerb
        const eKerb = markNamedPart(makeMesh(`ramp_entry_kerb_${tag}`, entryKerbGeo, matKerbA));
        eKerb.position.set(kerbX, L.deckH + 0.05, -L.halfSnap + 0.425);
        animGroup.add(eKerb);

        // Recessed storm drain on level entry apron
        const drain = markNamedPart(makeMesh(`ramp_entry_drain_${tag}`, drainGeo, matSteel));
        drain.position.set(sgn * (L.trackW * 0.5 - 0.28), L.deckH - 0.016, -3.55);
        animGroup.add(drain);

        // Sloped side girder supporting the kerb
        const sideBeamProfile = [
            [L.rampStartZ, L.deckH - 0.02],
            [L.rampEndZ, botEndY - 0.04],
            [L.rampEndZ, topEndY + 0.02],
            [L.rampStartZ, L.deckH + 0.02]
        ];
        const sideBeam = markNamedPart(makeMesh(
            `ramp_side_girder_${tag}`,
            bakeConvexEdgeHighlight(makeBeveledExtrude(sideBeamProfile, L.curbW + 0.08, 0.014, { axis: 'x', bevelSegments: 2 })),
            matDarkSteel
        ));
        sideBeam.position.set(kerbX, 0, 0);
        animGroup.add(sideBeam);

        // Alternating red/white sloped apex kerbs
        for (let k = 0; k < kerbCount; k++) {
            const kt = (k + 0.5) / kerbCount;
            const kz = L.rampStartZ + kt * L.rampRun;
            const ky = evalRampY(kz);
            const kMat = k % 2 === 0 ? matKerbB : matKerbA;
            const kMesh = makeMesh(`ramp_apex_kerb_${tag}_${k + 1}`, kerbGeo, kMat);
            kMesh.position.set(kerbX, ky + 0.055, kz);
            kMesh.rotation.x = -L.slopeRad;
            animGroup.add(kMesh);
        }

        // Optional Safety Guardrails + Lean Tire-Barrier Stacks
        if (hasTireBarriers) {
            const railX = sgn * (L.trackW * 0.5 + L.curbW + 0.10);
            const postZs = [-3.55, -1.6, 0.35, 2.25, 3.72];
            for (let pi = 0; pi < postZs.length; pi++) {
                const pz = postZs[pi];
                const py = evalRampY(pz);
                const post = makeMesh(`ramp_guard_post_${tag}_${pi + 1}`, guardPostGeo, matSteel);
                post.position.set(railX, py + 0.28, pz);
                animGroup.add(post);
            }
            const midZ = (L.rampStartZ - 0.4 + L.rampEndZ) * 0.5;
            const midY = evalRampY(midZ) + 0.48;
            const rail = markNamedPart(makeMesh(`ramp_guard_rail_${tag}`, guardRailGeo, matSteel));
            rail.position.set(railX - sgn * 0.045, midY, midZ);
            rail.rotation.x = -L.slopeRad;
            animGroup.add(rail);

            // Lean 2-high tire stacks seated cleanly on the base plinth beside the lower/mid flanks
            const stackZs = [-3.4, -2.05, -0.75];
            const stackX = sgn * (L.totalW * 0.5 - 0.30);
            for (let si = 0; si < stackZs.length; si++) {
                const sz = stackZs[si];
                for (let tier = 0; tier < 2; tier++) {
                    const tire = makeMesh(`ramp_tire_${tag}_${si + 1}_${tier + 1}`, tireGeo, matRubber);
                    tire.rotation.x = Math.PI * 0.5;
                    tire.position.set(stackX, L.deckH + L.rTube + tier * (L.rTube * 1.92), sz);
                    animGroup.add(tire);
                }
            }
        }
    }
    kerbGeo.dispose();
    entryKerbGeo.dispose();
    drainGeo.dispose();
    tireGeo.dispose();
    guardPostGeo.dispose();
    guardRailGeo.dispose();

    // 6. Optional Overhead Launch Telemetry Gantry
    if (hasBoostGantry) {
        const gz = L.gantryZ;
        const deckAtGantry = evalRampY(gz);
        const gantryTopY = deckAtGantry + L.gantryClearH;
        const towerX = L.totalW * 0.5 - 0.28;
        const towerH = gantryTopY - L.deckH + 0.14;
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, towerH, 0.36, 0.018, 1, L.smooth));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.16, 0.48, 0.016, 1, L.smooth));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tower = markNamedPart(makeMesh(`ramp_gantry_tower_${tag}`, towerGeo, matDarkSteel));
            tower.position.set(sgn * towerX, L.deckH - 0.02 + towerH * 0.5, gz);
            animGroup.add(tower);

            const footCap = makeMesh(`ramp_gantry_foot_${tag}`, capGeo, matSteel);
            footCap.position.set(sgn * towerX, L.deckH + 0.06, gz);
            animGroup.add(footCap);

            // Angled knee gusset strut into crossbar
            makeStrutBetween(
                `ramp_gantry_gusset_${tag}`,
                [sgn * (towerX - 0.12), gantryTopY - 0.72, gz],
                [sgn * (towerX - 0.85), gantryTopY - 0.06, gz],
                0.065, matSteel, { embed: 0.04, radialSeg: 8, parent: animGroup }
            );
        }
        towerGeo.dispose();
        capGeo.dispose();

        const spanW = towerX * 2 + 0.36;
        const crossBeam = markNamedPart(makeMesh(
            'ramp_gantry_crossbeam',
            bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.34, 0.38, 0.02, 1, L.smooth)),
            matSteel
        ));
        crossBeam.position.set(0, gantryTopY, gz);
        animGroup.add(crossBeam);

        const signBoard = markNamedPart(makeMesh(
            'ramp_gantry_signboard',
            bakeConvexEdgeHighlight(makeRoundedBox(4.4, 0.78, 0.18, 0.018, 1, L.smooth)),
            matDarkSteel
        ));
        signBoard.position.set(0, gantryTopY + 0.06, gz);
        animGroup.add(signBoard);

        mountSurfaceDecal('ramp_gantry_banner_front', signBoard, matGantryDecal, [4.1, 0.66], {
            face: '-z', surfaceOffset: 0.005
        });
        mountSurfaceDecal('ramp_gantry_banner_back', signBoard, matGantryDecal, [4.1, 0.66], {
            face: '+z', surfaceOffset: 0.005
        });

        // 3 Launch Signal Beacons atop the gantry
        const beaconGeo = makeRoundedBox(L.rBeacon * 2.1, L.rBeacon * 1.4, L.rBeacon * 1.8, 0.025, 1, L.smooth);
        const housingGeo = makeRoundedBox(L.rBeacon * 2.5, L.rBeacon * 0.6, L.rBeacon * 2.2, 0.015, 1, L.smooth);
        for (const bx of [-1.45, 0, 1.45]) {
            const hMesh = makeMesh(`ramp_beacon_base_${bx}`, housingGeo, matDarkSteel);
            hMesh.position.set(bx, gantryTopY + 0.46, gz);
            animGroup.add(hMesh);

            const bMesh = makeMesh(`ramp_beacon_light_${bx}`, beaconGeo, matGlow, false);
            bMesh.position.set(bx, gantryTopY + 0.56, gz);
            animGroup.add(bMesh);
        }
        beaconGeo.dispose();
        housingGeo.dispose();
    }

    // 7. Standard Modular Track Ports & OBB Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, topEndY, L.halfSnap], [-L.slopeRad, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_ramp_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckH * 0.5, 0],
        halfExtents: [L.totalW * 0.5, L.deckH * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    const deckMidZ = (L.rampStartZ + L.rampEndZ) * 0.5;
    const deckMidY = evalRampY(deckMidZ) - L.deckThick * 0.45;
    addCollider({
        name: 'col_ramp_deck_obb',
        type: 'box',
        parentNode: animGroup,
        center: [0, deckMidY, deckMidZ],
        rot: [-L.slopeRad, 0, 0],
        halfExtents: [(L.trackW + L.curbW * 2) * 0.5, L.deckThick * 0.5, L.slopeLen * 0.5],
        layer: 'terrain'
    });
    if (hasTireBarriers) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_ramp_barrier_${tag}`,
                type: 'box',
                parentNode: animGroup,
                center: [sgn * (L.trackW * 0.5 + L.curbW + 0.12), deckMidY + 0.42, deckMidZ],
                rot: [-L.slopeRad, 0, 0],
                halfExtents: [0.14, 0.36, L.slopeLen * 0.5],
                layer: 'architecture'
            });
        }
    }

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