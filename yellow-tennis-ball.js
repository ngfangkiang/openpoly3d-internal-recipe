// Asset: yellow_tennis_ball | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial product showcase: Optic-yellow pressurized tennis ball with 3D saddle seam, court plinth & spin orbit.
export const meta = {
    id: 'yellow_tennis_ball',
    name: 'Yellow Tennis Ball',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_product', 'orbital_icon'],
    sceneTags: ['tennis', 'ball', 'sports', 'yellow', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'optic_yellow', options: ['optic_yellow', 'clay_court', 'night_neon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seamWidth: { type: 'number', group: 'proportion', default: 0.018, min: 0.012, max: 0.026, step: 0.002 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Optic Yellow', values: { colorway: 'optic_yellow', accentColor: '', seamWidth: 0.018, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standalone Match Ball', values: { colorway: 'optic_yellow', accentColor: '', seamWidth: 0.014, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Slam Trophy Ball', values: { colorway: 'optic_yellow', accentColor: '', seamWidth: 0.024, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Court Edition', values: { colorway: 'night_neon', accentColor: '#00E5FF', seamWidth: 0.020, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clay Court Plinth Ball', values: { colorway: 'clay_court', accentColor: '#FF9E2C', seamWidth: 0.018, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pro_tennis_racket', 'pressurized_ball_canister', 'tennis_court_scoreboard', 'championship_trophy_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['optic_yellow', 'clay_court', 'night_neon'], 'optic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seamWidth = clamp(options.seamWidth, 0.012, 0.026, 0.018);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, seamWidth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        optic_yellow: { felt: '#D8F338', feltLip: '#C5E02D', seam: '#F4F6F0', plinth: '#1E4D36', plinthTrim: '#163827', metal: '#D4A24C', rubber: '#262B33', glow: '#D8F338', ink: '#171C22' },
        clay_court: { felt: '#D6EE36', feltLip: '#C2D92B', seam: '#F6F2EA', plinth: '#B55739', plinthTrim: '#7D3924', metal: '#C9934E', rubber: '#2D2420', glow: '#FF9E2C', ink: '#261812' },
        night_neon: { felt: '#E4FF2B', feltLip: '#CCE622', seam: '#F7FAFC', plinth: '#232934', plinthTrim: '#181C24', metal: '#B8C4D0', rubber: '#14171D', glow: '#00E5FF', ink: '#101620' }
    };
    const pal = PALETTES[colorway] || PALETTES.optic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBallVal = 0.36 * S;
    const plinthHVal = hasPedestal ? 0.14 * S : 0;
    const hubHVal = hasPedestal ? 0.13 * S : 0;
    const ballCenterYVal = hasPedestal ? (plinthHVal + hubHVal + rBallVal * 0.86) : rBallVal;

    const L = strictLayout({
        S,
        rBall: rBallVal,
        rSeam: seamWidth * S,
        plinthW: 0.78 * S,
        plinthH: plinthHVal,
        plinthD: 0.66 * S,
        hubH: hubHVal,
        rHubBase: 0.17 * S,
        rHubTop: 0.12 * S,
        ballCenterY: ballCenterYVal,
        rOrbit: rBallVal * 1.38
    });

    const matFelt = makeMat('mat_ball_felt', 'primary_surface', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matFeltLip = makeMat('mat_ball_felt_lip', 'cloth_accent', {
        color: pal.feltLip, roughness: 0.92, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matSeam = makeMat('mat_seam_rubber', 'secondary_trim', {
        color: pal.seam, roughness: 0.64, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_plinth_court', 'stone_mineral', {
        color: pal.plinth, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinthTrim = makeMat('mat_plinth_trim', 'secondary_trim', {
        color: pal.plinthTrim, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cradle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_rubber_dark', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_led_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.optic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ball_felt) matByName.mat_ball_felt.color.set(p.felt);
        if (matByName.mat_ball_felt_lip) matByName.mat_ball_felt_lip.color.set(p.feltLip);
        if (matByName.mat_seam_rubber) matByName.mat_seam_rubber.color.set(p.seam);
        if (matByName.mat_plinth_court) matByName.mat_plinth_court.color.set(p.plinth);
        if (matByName.mat_plinth_trim) matByName.mat_plinth_trim.color.set(p.plinthTrim);
        if (matByName.mat_cradle_metal) matByName.mat_cradle_metal.color.set(p.metal);
        if (matByName.mat_rubber_dark) matByName.mat_rubber_dark.color.set(p.rubber);
        if (matByName.mat_led_accent) {
            matByName.mat_led_accent.color.set(g);
            setDayEmissive(matByName.mat_led_accent, g, 0.28);
            setNightEmissive(matByName.mat_led_accent, g, 1.45);
        }
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 32, hSeg: 24, amp: 0.0018 * S, freq: 9.0, seed: 101 });
    const ballMesh = markNamedPart(makeMesh('tennis_ball_felt_body', ballGeo, matFelt));
    corePivot.add(ballMesh);

    const sampleSeam = (n, radScale, latShift) => {
        const pts = [];
        const a = 0.65;
        const b = 0.35;
        const k = 2 * Math.sqrt(a * b);
        for (let i = 0; i < n; i++) {
            const t = (i / n) * Math.PI * 2;
            const u = a * Math.cos(t) + b * Math.cos(3 * t);
            const v = a * Math.sin(t) - b * Math.sin(3 * t);
            const w = k * Math.sin(2 * t);
            const sx = (u + v) * Math.SQRT1_2;
            const sy = w;
            const sz = (u - v) * Math.SQRT1_2;
            const du = -a * Math.sin(t) - 3 * b * Math.sin(3 * t);
            const dv = a * Math.cos(t) - 3 * b * Math.cos(3 * t);
            const dw = 2 * k * Math.cos(2 * t);
            const tx = (du + dv) * Math.SQRT1_2;
            const ty = dw;
            const tz = (du - dv) * Math.SQRT1_2;
            const bx = sy * tz - sz * ty;
            const by = sz * tx - sx * tz;
            const bz = sx * ty - sy * tx;
            const bLen = Math.hypot(bx, by, bz) || 1;
            const px = sx * L.rBall * radScale + (bx / bLen) * latShift;
            const py = sy * L.rBall * radScale + (by / bLen) * latShift;
            const pz = sz * L.rBall * radScale + (bz / bLen) * latShift;
            const pLen = Math.hypot(px, py, pz) || 1;
            const targetR = L.rBall * radScale;
            pts.push([(px / pLen) * targetR, (py / pLen) * targetR, (pz / pLen) * targetR]);
        }
        return pts;
    };

    const seamPts = sampleSeam(64, 0.996, 0);
    const seamMesh = markNamedPart(makeMesh('tennis_ball_seam_rubber', makeTaperedTube(seamPts, L.rSeam, 64, 10, { closed: true }), matSeam));
    corePivot.add(seamMesh);

    const lipShift = L.rSeam * 1.18;
    const lipRadius = L.rSeam * 0.56;
    const lipUpper = makeMesh('tennis_ball_seam_welt_a', makeTaperedTube(sampleSeam(48, 0.998, lipShift), lipRadius, 48, 6, { closed: true }), matFeltLip);
    const lipLower = makeMesh('tennis_ball_seam_welt_b', makeTaperedTube(sampleSeam(48, 0.998, -lipShift), lipRadius, 48, 6, { closed: true }), matFeltLip);
    corePivot.add(lipUpper, lipLower);

    const matLogoFront = makeCanvasDecal('mat_ball_logo_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.ink;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.fillText('OPEN', w * 0.5, h * 0.36, w * 0.72);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('PRO TOUR', w * 0.5, h * 0.55, w * 0.72);
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.fillText('1', w * 0.5, h * 0.74, w * 0.40);
    }, { width: 512, height: 512, clipCircle: true, transparent: true, alphaTest: 0.08, roughness: 0.88, metalness: 0.0 });
    mountSurfaceDecal('tennis_ball_logo_front', ballMesh, matLogoFront, [L.rBall * 0.64, L.rBall * 0.64], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
    });

    const matLogoBack = makeCanvasDecal('mat_ball_logo_back', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.ink;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText('ITF APPROVED', w * 0.5, h * 0.40, w * 0.76);
        ctx2d.fillRect(w * 0.24, h * 0.50, w * 0.52, 6);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('EXTRA DUTY FELT', w * 0.5, h * 0.63, w * 0.76);
    }, { width: 512, height: 512, clipCircle: true, transparent: true, alphaTest: 0.08, roughness: 0.88, metalness: 0.0 });
    mountSurfaceDecal('tennis_ball_logo_back', ballMesh, matLogoBack, [L.rBall * 0.60, L.rBall * 0.60], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('court_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinthTrim));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const courtDeck = makeMesh('court_plinth_deck', makeRecessedPanel(L.plinthW * 0.88, 0.036 * S, L.plinthD * 0.86, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }), matPlinth);
        courtDeck.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(courtDeck);

        const lineY = L.plinthH + 0.013 * S;
        const centerLine = makeMesh('court_line_center', makeRoundedBox(L.plinthW * 0.76, 0.008 * S, 0.018 * S, 0.002 * S, 2, 2.2), matSeam);
        centerLine.position.set(0, lineY, 0);
        animGroup.add(centerLine);

        for (const sz of [-1, 1]) {
            const sideLine = makeMesh(`court_line_side_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.plinthW * 0.76, 0.008 * S, 0.014 * S, 0.002 * S, 2, 2.2), matSeam);
            sideLine.position.set(0, lineY, sz * (L.plinthD * 0.30));
            animGroup.add(sideLine);
        }

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
                const rivet = makeMesh(`plinth_corner_rivet_${tag}`, rivetGeo, matMetal);
                rivet.position.set(sx * (L.plinthW * 0.44), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.42));
                animGroup.add(rivet);
            }
        }
        footGeo.dispose();
        rivetGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('plinth_plaque_bezel', makeRoundedBox(0.34 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plinth_plaque', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121821';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('OPTIC YELLOW', 34, h * 0.38, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.fillText('PRESSURIZED MATCH EDITION', 34, h * 0.70, w - 68);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('plinth_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh('plinth_rear_vent', makeRecessedPanel(0.32 * S, 0.072 * S, 0.032 * S, 0.016 * S, 0.014 * S, 0.005 * S), matRubber);
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.004 * S);
        animGroup.add(rearPlate);

        const hubProfile = [
            [0, 0],
            [L.rHubBase, 0],
            [L.rHubBase, L.hubH * 0.24],
            [L.rHubTop * 1.16, L.hubH * 0.52],
            [L.rHubTop, L.hubH * 0.86],
            [L.rHubTop * 0.82, L.hubH],
            [0, L.hubH]
        ];
        const cradleHub = markNamedPart(makeMesh('cradle_hub', makeLatheProfile(hubProfile, 24), matMetal));
        cradleHub.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(cradleHub);

        const ledRingGeo = new THREE.TorusGeometry(L.rHubBase * 0.96, 0.012 * S, 8, 28);
        const ledRing = makeMesh('cradle_ring_led', ledRingGeo, matGlow, false);
        ledRing.rotation.x = Math.PI * 0.5;
        ledRing.position.set(0, L.plinthH + 0.032 * S, 0);
        animGroup.add(ledRing);
        ledRingGeo.dispose();

        const padGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.044 * S, 0.008 * S, 2, 2.3);
        const hubTopY = L.plinthH + L.hubH;
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const p0 = [ca * (L.rHubTop * 0.72), hubTopY - 0.018 * S, sa * (L.rHubTop * 0.72)];
            const p1 = [ca * (L.rBall * 0.76), L.ballCenterY - L.rBall * 0.80, sa * (L.rBall * 0.76)];
            const p2 = [ca * (L.rBall * 0.86), L.ballCenterY - L.rBall * 0.50, sa * (L.rBall * 0.86)];
            const prong = makeMesh(`cradle_prong_${i + 1}`, makeTaperedTube([p0, p1, p2], [0.022 * S, 0.018 * S, 0.014 * S], 14, 8), matMetal);
            animGroup.add(prong);
            const pad = makeMesh(`cradle_pad_${i + 1}`, padGeo, matRubber);
            pad.position.set(ca * (L.rBall * 0.84), L.ballCenterY - L.rBall * 0.51, sa * (L.rBall * 0.84));
            pad.rotation.set(0, -ang + Math.PI * 0.5, 0);
            animGroup.add(pad);
        }
        padGeo.dispose();

        addAutoCollider(plinth, { name: 'col_court_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ballCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 36);
        const ringMesh = makeMesh('spin_orbit_ring', ringGeo, matMetal);
        ringMesh.rotation.set(0.42, 0, -0.26);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.030 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const orb = makeMesh(`spin_orbit_node_${sgn > 0 ? 'a' : 'b'}`, nodeGeo, matGlow, false);
            orb.userData.allowFloat = true;
            orb.position.set(sgn * L.rOrbit * Math.cos(-0.26), sgn * L.rOrbit * Math.sin(-0.26) * Math.cos(0.42), sgn * L.rOrbit * Math.sin(-0.26) * Math.sin(0.42));
            ringPivot.add(orb);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rBall + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_tennis_ball_main', type: 'sphere', parentNode: corePivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}