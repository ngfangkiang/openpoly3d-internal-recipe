// Asset: basketball | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted 8-panel pebbled basketball with curved rubber channels, valve assembly, decals & optional court pedestal

export const meta = {
    id: 'basketball',
    name: 'Pro Court Basketball',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_equipment', 'pickup_prop'],
    sceneTags: ['basketball', 'sports', 'court', 'product', 'collector', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_orange', options: ['classic_orange', 'championship_gold', 'street_obsidian', 'cyber_court'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribThickness: { type: 'number', group: 'proportion', default: 0.012, min: 0.008, max: 0.018, step: 0.002 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Court Collector', values: { colorway: 'classic_orange', accentColor: '', ribThickness: 0.012, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standalone Game Ball', values: { colorway: 'classic_orange', accentColor: '', ribThickness: 0.010, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'MVP Trophy Edition', values: { colorway: 'championship_gold', accentColor: '#FF9E2C', ribThickness: 0.016, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Neon Night Court', values: { colorway: 'cyber_court', accentColor: '#00E5FF', ribThickness: 0.014, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streetball Obsidian', values: { colorway: 'street_obsidian', accentColor: '#FF3B6B', ribThickness: 0.014, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['basketball_hoop_stand', 'court_trophy_cup', 'gym_duffel_bag', 'court_scoreboard_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_orange', 'championship_gold', 'street_obsidian', 'cyber_court'], 'classic_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribThickness = clamp(options.ribThickness, 0.008, 0.018, 0.012);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ribThickness, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        classic_orange: { ball: '#D86327', seam: '#23262C', metal: '#D4A24C', wood: '#C8965E', plinth: '#262B34', glow: '#FF9E2C' },
        championship_gold: { ball: '#D9A43B', seam: '#28221D', metal: '#E4C068', wood: '#9C6B3F', plinth: '#231E1B', glow: '#FFD166' },
        street_obsidian: { ball: '#313640', seam: '#16191F', metal: '#B8C4D0', wood: '#7C5A3C', plinth: '#1E222A', glow: '#FF3B6B' },
        cyber_court: { ball: '#2E3B56', seam: '#182030', metal: '#98B4D4', wood: '#4B5870', plinth: '#1A202C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });

    const rBallVal = 0.36 * S;
    const plinthHVal = 0.13 * S;
    const footLiftVal = 0.018 * S;
    const deckTopVal = footLiftVal + plinthHVal + 0.018 * S;
    const collarTopVal = deckTopVal + 0.048 * S;
    const ballCenterYVal = hasPedestal ? collarTopVal + rBallVal + 0.036 * S : rBallVal;

    const L = strictLayout({
        S,
        rBall: rBallVal,
        rSeam: rBallVal + 0.0018 * S,
        rRib: ribThickness * S,
        plinthW: 0.68 * S,
        plinthH: plinthHVal,
        plinthD: 0.56 * S,
        footLift: footLiftVal,
        deckTopY: deckTopVal,
        collarTopY: collarTopVal,
        ballCenterY: ballCenterYVal,
        rCollar: 0.175 * S,
        rOrbit: rBallVal + 0.115 * S
    });

    const matBall = makeMat('mat_ball_leather', 'primary_surface', {
        color: pal.ball, roughness: 0.74, metalness: 0.02, microKind: 'leather', normalScale: 0.85,
        aoMode: 'warm', aoAxis: 'radial', aoBottom: 0.72, aoTop: 1.04
    });
    const matSeam = makeMat('mat_ball_seam', 'secondary_trim', {
        color: pal.seam, roughness: 0.88, metalness: 0.02, microKind: 'rubber', normalScale: 0.65
    });
    const matMetal = makeMat('mat_metal_brass', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matWood = makeMat('mat_court_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.44, metalness: 0.02, microKind: 'wood', hdrClearcoat: 0.50
    });
    const matPlinth = makeMat('mat_plinth_base', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_glow_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ball_leather) matByName.mat_ball_leather.color.set(p.ball);
        if (matByName.mat_ball_seam) matByName.mat_ball_seam.color.set(p.seam);
        if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.metal);
        if (matByName.mat_court_wood) matByName.mat_court_wood.color.set(p.wood);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_glow_accent) {
            matByName.mat_glow_accent.color.set(g);
            setDayEmissive(matByName.mat_glow_accent, g, 0.32);
            setNightEmissive(matByName.mat_glow_accent, g, 1.55);
        }
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spherePts = [];
    const latSegs = lodSeg(20, 12);
    for (let i = 0; i <= latSegs; i++) {
        const phi = (i / latSegs) * Math.PI;
        const rx = (i === 0 || i === latSegs) ? 0 : Math.sin(phi) * L.rBall;
        const ry = -Math.cos(phi) * L.rBall;
        spherePts.push([rx, ry]);
    }
    const ballMesh = markNamedPart(makeMesh('basketball_shell', makeLatheProfile(spherePts, lodSeg(28, 16)), matBall));
    corePivot.add(ballMesh);

    const seamSegs = lodSeg(38, 22);
    const eqPts = [];
    const merPts = [];
    for (let i = 0; i < seamSegs; i++) {
        const a = (i / seamSegs) * Math.PI * 2;
        eqPts.push([Math.cos(a) * L.rSeam, 0, Math.sin(a) * L.rSeam]);
        merPts.push([0, Math.sin(a) * L.rSeam, Math.cos(a) * L.rSeam]);
    }
    const seamEq = markNamedPart(makeMesh('basketball_seam_equator', makeTaperedTube(eqPts, L.rRib, seamSegs, 8, { closed: true, profile: 'round' }), matSeam));
    const seamMer = markNamedPart(makeMesh('basketball_seam_meridian', makeTaperedTube(merPts, L.rRib, seamSegs, 8, { closed: true, profile: 'round' }), matSeam));
    corePivot.add(seamEq, seamMer);

    for (const sgn of [-1, 1]) {
        const lobePts = [];
        for (let i = 0; i < seamSegs; i++) {
            const theta = (i / seamSegs) * Math.PI * 2;
            const alpha = (51 + 14 * Math.cos(2 * theta)) * Math.PI / 180;
            const px = sgn * L.rSeam * Math.cos(alpha);
            const py = L.rSeam * Math.sin(alpha) * Math.sin(theta);
            const pz = L.rSeam * Math.sin(alpha) * Math.cos(theta);
            lobePts.push([px, py, pz]);
        }
        const lobeSeam = markNamedPart(makeMesh(`basketball_seam_lobe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(lobePts, L.rRib, seamSegs, 8, { closed: true, profile: 'round' }), matSeam));
        corePivot.add(lobeSeam);
    }

    const capGeo = new THREE.SphereGeometry(L.rRib * 1.18, 8, 6);
    const poleCapTop = makeMesh('basketball_pole_cap_top', capGeo, matSeam);
    poleCapTop.position.set(0, L.rSeam, 0);
    const poleCapBot = makeMesh('basketball_pole_cap_bot', capGeo, matSeam);
    poleCapBot.position.set(0, -L.rSeam, 0);
    corePivot.add(poleCapTop, poleCapBot);

    const alphaEq = 65 * Math.PI / 180;
    const eqNodeCoords = [
        ['f', 0, 0, L.rSeam],
        ['b', 0, 0, -L.rSeam],
        ['fl', L.rSeam * Math.cos(alphaEq), 0, L.rSeam * Math.sin(alphaEq)],
        ['fr', -L.rSeam * Math.cos(alphaEq), 0, L.rSeam * Math.sin(alphaEq)],
        ['bl', L.rSeam * Math.cos(alphaEq), 0, -L.rSeam * Math.sin(alphaEq)],
        ['br', -L.rSeam * Math.cos(alphaEq), 0, -L.rSeam * Math.sin(alphaEq)]
    ];
    for (const [tag, jx, jy, jz] of eqNodeCoords) {
        const node = makeMesh(`basketball_seam_junction_${tag}`, capGeo, matSeam);
        node.position.set(jx, jy, jz);
        corePivot.add(node);
    }
    capGeo.dispose();

    const valvePivot = mountPivotAtLocal('valve_mount', corePivot, [0, L.rBall * 0.64, -L.rBall * 0.75]);
    valvePivot.rotation.set(-0.72, 0, 0);
    const valveGrommet = markNamedPart(makeMesh('basketball_valve_grommet', makeLatheProfile([
        [0, -0.012 * S], [0.022 * S, -0.012 * S], [0.024 * S, 0.004 * S], [0.018 * S, 0.008 * S], [0, 0.008 * S]
    ], 14), matSeam));
    valveGrommet.rotation.x = -Math.PI * 0.5;
    const valveBrass = makeMesh('basketball_valve_brass_ring', new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 14), matMetal);
    valveBrass.position.set(0, 0, -0.007 * S);
    const valvePin = makeMesh('basketball_valve_pin_core', new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.010 * S, 8), matPlinth);
    valvePin.rotation.x = Math.PI * 0.5;
    valvePin.position.set(0, 0, -0.006 * S);
    valvePivot.add(valveGrommet, valveBrass, valvePin);

    const matFrontBadge = makeCanvasDecal('mat_ball_logo_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181B22';
        ctx2d.beginPath();
        ctx2d.roundRect(24, 24, w - 48, h - 48, 28);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E4C068';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO COURT', w * 0.5, h * 0.42, w - 96);
        ctx2d.fillStyle = '#E4C068';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('OFFICIAL SIZE 07', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 224, roughness: 0.48, metalness: 0.14 });
    mountSurfaceDecal('basketball_logo_front', ballMesh, matFrontBadge, [0.22 * S, 0.096 * S], {
        face: '+z', offsetUV: [0, 0.13 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: corePivot
    });

    const matBackBadge = makeCanvasDecal('mat_ball_spec_back', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1E26';
        ctx2d.beginPath();
        ctx2d.roundRect(28, 28, w - 56, h - 56, 24);
        ctx2d.fill();
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 50px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('INFLATE 7-9 PSI', w * 0.5, h * 0.40, w - 96);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('MOISTEN NEEDLE', w * 0.5, h * 0.70, w - 96);
    }, { width: 512, height: 200, roughness: 0.52, metalness: 0.10 });
    mountSurfaceDecal('basketball_spec_back', ballMesh, matBackBadge, [0.20 * S, 0.080 * S], {
        face: '-z', offsetUV: [0, -0.13 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: corePivot
    });

    const matSideEmblem = makeCanvasDecal('mat_ball_side_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181B22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E4C068';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('07', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('basketball_emblem_l', ballMesh, matSideEmblem, [0.115 * S, 0.115 * S], {
        face: '+x', shape: 'circle', offsetUV: [0, 0.115 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: corePivot
    });
    mountSurfaceDecal('basketball_emblem_r', ballMesh, matSideEmblem, [0.115 * S, 0.115 * S], {
        face: '-x', shape: 'circle', offsetUV: [0, 0.115 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: corePivot
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('pedestal_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.footLift + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const courtDeck = markNamedPart(makeMesh('pedestal_court_deck', makeRoundedBox(L.plinthW - 0.06 * S, 0.026 * S, L.plinthD - 0.06 * S, 0.010 * S, 2, 2.5), matWood));
        courtDeck.position.set(0, L.footLift + L.plinthH + 0.005 * S, 0);
        animGroup.add(courtDeck);

        const footGeo = makeRoundedBox(0.095 * S, 0.030 * S, 0.095 * S, 0.010 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSeam);
                foot.position.set(sx * (L.plinthW * 0.39), 0.015 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collarPts = [
            [0, 0], [L.rCollar, 0], [L.rCollar * 0.96, 0.022 * S], [L.rCollar * 0.84, 0.048 * S], [0, 0.048 * S]
        ];
        const collar = markNamedPart(makeMesh('pedestal_brass_collar', bakeConvexEdgeHighlight(makeLatheProfile(collarPts, lodSeg(24, 14))), matMetal));
        collar.position.set(0, L.deckTopY - 0.006 * S, 0);
        animGroup.add(collar);

        const seatCupPts = [
            [0, 0], [0.068 * S, 0], [0.088 * S, 0.038 * S], [0.072 * S, 0.056 * S], [0, 0.042 * S]
        ];
        const seatCup = makeMesh('pedestal_center_seat_cup', makeLatheProfile(seatCupPts, 18), matSeam);
        seatCup.position.set(0, L.collarTopY - 0.010 * S, 0);
        animGroup.add(seatCup);

        const ledRing = markNamedPart(makeMesh('pedestal_led_ring', new THREE.TorusGeometry(L.rCollar * 0.80, 0.010 * S, 8, lodSeg(28, 16)), matGlow, false));
        ledRing.rotation.x = Math.PI * 0.5;
        ledRing.position.set(0, L.collarTopY - 0.002 * S, 0);
        animGroup.add(ledRing);

        const padGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 8);
        const prongAngles = [55, 180, 305];
        for (let i = 0; i < prongAngles.length; i++) {
            const rad = prongAngles[i] * Math.PI / 180;
            const cs = Math.cos(rad);
            const sn = Math.sin(rad);
            const rTip = L.rBall * 0.84;
            const yTip = L.ballCenterY - L.rBall * 0.53;
            const prongPts = [
                [sn * (L.rCollar * 0.72), L.collarTopY - 0.018 * S, cs * (L.rCollar * 0.72)],
                [sn * (L.rCollar * 1.18), L.collarTopY + 0.035 * S, cs * (L.rCollar * 1.18)],
                [sn * (rTip * 0.96), yTip - 0.045 * S, cs * (rTip * 0.96)],
                [sn * rTip, yTip, cs * rTip]
            ];
            const prong = makeMesh(`pedestal_cradle_prong_${i + 1}`, makeTaperedTube(prongPts, [0.020 * S, 0.016 * S, 0.014 * S, 0.013 * S], 14, 8, { profile: 'round' }), matMetal);
            const pad = makeMesh(`pedestal_cradle_pad_${i + 1}`, padGeo, matSeam);
            pad.position.set(sn * (rTip - 0.006 * S), yTip + 0.004 * S, cs * (rTip - 0.006 * S));
            const bolt = makeMesh(`pedestal_collar_bolt_${i + 1}`, boltGeo, matMetal);
            bolt.position.set(sn * (L.rCollar * 0.90), L.deckTopY + 0.020 * S, cs * (L.rCollar * 0.90));
            animGroup.add(prong, pad, bolt);
        }
        padGeo.dispose();
        boltGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('pedestal_plaque_bezel', makeRoundedBox(0.32 * S, 0.078 * S, 0.036 * S, 0.010 * S, 2, 2.5), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_pedestal_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141821';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PRO COURT · SERIES 07', w * 0.5, h * 0.52, w - 48);
        }, { width: 512, height: 128, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('pedestal_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPlate = makeMesh('pedestal_rear_serial_plate', makeRecessedPanel(0.24 * S, 0.064 * S, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S), matMetal);
        rearPlate.rotation.y = Math.PI;
        mountOnBounds(rearPlate, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);

        addAutoCollider(plinth, { name: 'col_basketball_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ballCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitBand = markNamedPart(makeMesh('showcase_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, lodSeg(32, 18)), matMetal));
        orbitBand.rotation.set(0.36, 0, 0.18);
        const orbitGlow = makeMesh('showcase_orbit_accent', new THREE.TorusGeometry(L.rOrbit - 0.012 * S, 0.007 * S, 6, lodSeg(28, 16)), matGlow, false);
        orbitGlow.rotation.set(0.36, 0, 0.18);
        ringPivot.add(orbitBand, orbitGlow);
    }

    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rBall + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_basketball_sphere', type: 'sphere', parentNode: corePivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}