// Asset: ribbed_basketball | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ribbed_basketball',
    name: 'Ribbed Pro Basketball',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['sports', 'basketball', 'ribbed', 'product', 'showcase', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_orange', options: ['classic_orange', 'street_obsidian', 'court_crimson', 'mint_edition'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribDepth: { type: 'number', group: 'proportion', default: 0.014, min: 0.008, max: 0.022, step: 0.002 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasTechCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Pro Showcase',
            values: { colorway: 'classic_orange', accentColor: '', ribDepth: 0.014, hasDisplayStand: true, hasTechCollar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mint Floor Ball',
            values: { colorway: 'mint_edition', accentColor: '', ribDepth: 0.008, hasDisplayStand: false, hasTechCollar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Trophy',
            values: { colorway: 'court_crimson', accentColor: '', ribDepth: 0.022, hasDisplayStand: true, hasTechCollar: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Court Obsidian',
            values: { colorway: 'street_obsidian', accentColor: '#00E5FF', ribDepth: 0.016, hasDisplayStand: true, hasTechCollar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Court-Ready Ribbed',
            values: { colorway: 'classic_orange', accentColor: '#FF9E2C', ribDepth: 0.018, hasDisplayStand: false, hasTechCollar: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['basketball_display_hoop', 'pro_training_sneaker', 'insulated_sport_bottle', 'digital_court_scoreboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_orange', 'street_obsidian', 'court_crimson', 'mint_edition'], 'classic_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribDepth = clamp(options.ribDepth, 0.008, 0.022, 0.014);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasTechCollar = options.hasTechCollar !== undefined ? Boolean(options.hasTechCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, ribDepth, hasDisplayStand, hasTechCollar, nightMode, scale: S });

    const PALETTES = {
        classic_orange: { ball: '#D96226', rib: '#252930', panelRib: '#B84B18', metal: '#D4A24C', plinth: '#262B34', glow: '#FF9E2C' },
        street_obsidian: { ball: '#363C47', rib: '#181B22', panelRib: '#272C36', metal: '#B8C4D0', plinth: '#1E222B', glow: '#00E5FF' },
        court_crimson: { ball: '#C43644', rib: '#232026', panelRib: '#9E2431', metal: '#D4A24C', plinth: '#292226', glow: '#FF9E2C' },
        mint_edition: { ball: '#3B9C7C', rib: '#1F2D2B', panelRib: '#2B7D62', metal: '#DCE4EC', plinth: '#23302F', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBall = 0.36 * S;
    const plinthH = 0.13 * S;
    const cradleLift = 0.11 * S;
    const ballCenterY = hasDisplayStand ? (plinthH + cradleLift + rBall) : rBall;

    const L = strictLayout({
        S,
        rBall,
        ribDepthScaled: ribDepth * S,
        rSeamTube: (0.0085 + ribDepth * 0.34) * S,
        rTractionRib: (0.0052 + ribDepth * 0.24) * S,
        plinthH,
        rPlinthBot: 0.32 * S,
        rPlinthTop: 0.27 * S,
        cradleLift,
        ballCenterY,
        rValve: 0.024 * S,
        valveH: 0.014 * S
    });

    const matBall = makeMat('mat_ball_primary', 'primary_surface', {
        color: pal.ball, roughness: 0.68, metalness: 0.04,
        microKind: 'leather', normalScale: 0.9, aoAxis: 'radial_y', aoMode: 'warm'
    });
    const matRib = makeMat('mat_ball_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.86, metalness: 0.02,
        microKind: 'rubber', normalScale: 0.7, aoAxis: 'radial_y'
    });
    const matPanelRib = makeMat('mat_ball_panel_rib', 'primary_surface', {
        color: pal.panelRib, roughness: 0.74, metalness: 0.03,
        microKind: 'rubber', normalScale: 0.8, aoAxis: 'radial_y', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_ball_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_ball_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ball_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ball_primary) matByName.mat_ball_primary.color.set(p.ball);
        if (matByName.mat_ball_rib) matByName.mat_ball_rib.color.set(p.rib);
        if (matByName.mat_ball_panel_rib) matByName.mat_ball_panel_rib.color.set(p.panelRib);
        if (matByName.mat_ball_metal) matByName.mat_ball_metal.color.set(p.metal);
        if (matByName.mat_ball_plinth) matByName.mat_ball_plinth.color.set(p.plinth);
        if (matByName.mat_ball_glow) {
            matByName.mat_ball_glow.color.set(g);
            setDayEmissive(matByName.mat_ball_glow, g, 0.28);
            setNightEmissive(matByName.mat_ball_glow, g, 1.45);
        }
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const sphereProfile = [];
    const latSteps = 22;
    for (let i = 0; i <= latSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
        const rx = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rBall;
        const py = Math.sin(phi) * L.rBall;
        sphereProfile.push([rx, py]);
    }
    const ballCore = markNamedPart(makeMesh('ball_core_shell', makeLatheProfile(sphereProfile, 28), matBall));
    corePivot.add(ballCore);

    const rSeamSurface = L.rBall + L.ribDepthScaled * 0.22;
    const eqPts = [];
    const merPts = [];
    const seamSamples = 32;
    for (let i = 0; i < seamSamples; i++) {
        const a = (i / seamSamples) * Math.PI * 2;
        eqPts.push([Math.cos(a) * rSeamSurface, 0, Math.sin(a) * rSeamSurface]);
        merPts.push([Math.cos(a) * rSeamSurface, Math.sin(a) * rSeamSurface, 0]);
    }
    const seamEquator = markNamedPart(makeMesh(
        'seam_equator',
        makeTaperedTube(eqPts, L.rSeamTube, 32, 6, { profile: 'd_trim', closed: true, normalHint: [0, 1, 0] }),
        matRib
    ));
    const seamMeridian = markNamedPart(makeMesh(
        'seam_meridian',
        makeTaperedTube(merPts, L.rSeamTube, 32, 6, { profile: 'd_trim', closed: true, normalHint: [0, 0, 1] }),
        matRib
    ));
    corePivot.add(seamEquator, seamMeridian);

    for (const sx of [-1, 1]) {
        const sidePts = [];
        for (let i = 0; i < seamSamples; i++) {
            const th = (i / seamSamples) * Math.PI * 2;
            const xRaw = sx * (0.62 + 0.28 * Math.cos(2 * th));
            const yRaw = 0.72 * Math.sin(th);
            const zRaw = 0.72 * Math.cos(th);
            const invLen = rSeamSurface / Math.hypot(xRaw, yRaw, zRaw);
            sidePts.push([xRaw * invLen, yRaw * invLen, zRaw * invLen]);
        }
        const sideSeam = markNamedPart(makeMesh(
            `seam_side_${sx > 0 ? 'l' : 'r'}`,
            makeTaperedTube(sidePts, L.rSeamTube * 0.96, 32, 6, { profile: 'd_trim', closed: true, normalHint: [sx, 0, 0] }),
            matRib
        ));
        corePivot.add(sideSeam);
    }

    const rTractionSurface = L.rBall + L.ribDepthScaled * 0.28;
    const latBands = [0.24, 0.50, 0.76];
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        for (const sy of [-1, 1]) {
            const yTag = sy > 0 ? 't' : 'b';
            for (const [idx, latFrac] of latBands.entries()) {
                const elev = sy * (latFrac * 0.88);
                const arcSpan = 0.56 - idx * 0.11;
                const arcPts = [];
                const arcSteps = 12;
                for (let k = 0; k <= arcSteps; k++) {
                    const u = (k / arcSteps) * 2 - 1;
                    const az = (sz > 0 ? 0 : Math.PI) + u * arcSpan;
                    const ce = Math.cos(elev);
                    arcPts.push([
                        Math.sin(az) * ce * rTractionSurface,
                        Math.sin(elev) * rTractionSurface,
                        Math.cos(az) * ce * rTractionSurface
                    ]);
                }
                const radii = [L.rTractionRib * 0.55, L.rTractionRib, L.rTractionRib, L.rTractionRib * 0.55];
                const ribMesh = makeMesh(
                    `traction_rib_${zTag}_${yTag}_${idx + 1}`,
                    makeTaperedTube(arcPts, radii, 12, 6, { profile: 'round', closed: false, capEnds: true }),
                    matPanelRib
                );
                corePivot.add(ribMesh);
            }
        }
    }

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const sy of [-1, 1]) {
            const yTag = sy > 0 ? 't' : 'b';
            const lobePts = [];
            for (let k = 0; k <= 10; k++) {
                const u = (k / 10) * 2 - 1;
                const yRaw = sy * (0.28 + 0.14 * (1 - u * u));
                const zRaw = u * 0.34;
                const xRaw = sx * 0.90;
                const invLen = rTractionSurface / Math.hypot(xRaw, yRaw, zRaw);
                lobePts.push([xRaw * invLen, yRaw * invLen, zRaw * invLen]);
            }
            const lobeRib = makeMesh(
                `side_rib_${sTag}_${yTag}`,
                makeTaperedTube(lobePts, [L.rTractionRib * 0.55, L.rTractionRib, L.rTractionRib * 0.55], 10, 6, { profile: 'round', closed: false, capEnds: true }),
                matPanelRib
            );
            corePivot.add(lobeRib);
        }
    }

    const poleCapGeo = makeLatheProfile([
        [0, 0], [L.rSeamTube * 1.9, 0], [L.rSeamTube * 1.7, L.ribDepthScaled * 0.52], [0, L.ribDepthScaled * 0.62]
    ], 12);
    for (const sy of [-1, 1]) {
        const poleCap = makeMesh(`pole_junction_cap_${sy > 0 ? 'top' : 'bot'}`, poleCapGeo, matRib);
        poleCap.position.set(0, sy * (L.rBall - 0.004 * S), 0);
        if (sy < 0) poleCap.rotation.x = Math.PI;
        corePivot.add(poleCap);
    }
    poleCapGeo.dispose();

    const valveAz = 0.48;
    const valveEl = 0.84;
    const vNx = Math.sin(valveAz) * Math.cos(valveEl);
    const vNy = Math.sin(valveEl);
    const vNz = Math.cos(valveAz) * Math.cos(valveEl);
    const valveGroup = makeGroup('inflation_valve_group');
    valveGroup.position.set(vNx * (L.rBall - 0.006 * S), vNy * (L.rBall - 0.006 * S), vNz * (L.rBall - 0.006 * S));
    valveGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(vNx, vNy, vNz));
    const valveGrommet = markNamedPart(makeMesh('valve_grommet', makeLatheProfile([
        [0, 0], [L.rValve * 1.15, 0], [L.rValve * 1.05, L.valveH * 0.85], [L.rValve * 0.65, L.valveH], [0, L.valveH * 0.72]
    ], 14), matRib));
    const valveBrass = markNamedPart(makeMesh('valve_brass_ring', makeLatheProfile([
        [L.rValve * 0.42, L.valveH * 0.4], [L.rValve * 0.72, L.valveH * 0.4], [L.rValve * 0.66, L.valveH * 1.06], [L.rValve * 0.42, L.valveH * 1.06]
    ], 14), matMetal));
    const valvePin = makeMesh('valve_port_core', new THREE.CylinderGeometry(L.rValve * 0.24, L.rValve * 0.24, L.valveH * 0.9, 8), matPlinth);
    valvePin.position.y = L.valveH * 0.48;
    valveGroup.add(valveGrommet, valveBrass, valvePin);
    corePivot.add(valveGroup);

    if (hasTechCollar) {
        const eqCollarPts = [];
        const rCollar = L.rBall + L.ribDepthScaled * 0.46;
        for (const sy of [-1, 1]) {
            eqCollarPts.length = 0;
            const yBand = sy * 0.028 * S;
            const rBand = Math.sqrt(Math.max(0.01, rCollar * rCollar - yBand * yBand));
            for (let i = 0; i < 32; i++) {
                const a = (i / 32) * Math.PI * 2;
                eqCollarPts.push([Math.cos(a) * rBand, yBand, Math.sin(a) * rBand]);
            }
            const collarBand = makeMesh(
                `tech_collar_band_${sy > 0 ? 'top' : 'bot'}`,
                makeTaperedTube(eqCollarPts, L.rTractionRib * 0.68, 32, 6, { profile: 'round', closed: true }),
                matMetal
            );
            corePivot.add(collarBand);
        }

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.006 * S, 2, roleProfile.smoothness));
        const pipGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const lugAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
        for (const [idx, ang] of lugAngles.entries()) {
            const nx = Math.sin(ang);
            const nz = Math.cos(ang);
            const lug = makeMesh(`tech_equator_lug_${idx + 1}`, lugGeo, matMetal);
            lug.position.set(nx * (L.rBall + L.ribDepthScaled * 0.24), 0, nz * (L.rBall + L.ribDepthScaled * 0.24));
            lug.rotation.y = ang;
            const pip = makeMesh(`tech_equator_led_${idx + 1}`, pipGeo, matGlow, false);
            pip.position.set(nx * (L.rBall + L.ribDepthScaled * 0.24 + 0.010 * S), 0, nz * (L.rBall + L.ribDepthScaled * 0.24 + 0.010 * S));
            pip.rotation.y = ang;
            corePivot.add(lug, pip);
        }
        lugGeo.dispose();
        pipGeo.dispose();
    }

    const matFrontCrest = makeCanvasDecal('mat_ball_front_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181B22';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 22, w - 48, h - 44);
        ctx2d.fillStyle = '#181B22';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO RIBBED', w * 0.5, h * 0.42, w - 84);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.22, h * 0.66, w * 0.56, 12);
        ctx2d.fillStyle = '#181B22';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('OFFICIAL GRIP 07', w * 0.5, h * 0.80, w - 96);
    }, { width: 512, height: 224, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('ball_front_decal', ballCore, matFrontCrest, [0.23 * S, 0.10 * S], {
        face: '+z', offsetUV: [0, 0.115 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
    });

    const matRearSpec = makeCanvasDecal('mat_ball_rear_spec', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181B22';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#181B22';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SIZE 7', w * 0.5, h * 0.42, w * 0.62);
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('7-9 PSI', w * 0.5, h * 0.62, w * 0.58);
    }, { width: 320, height: 320, clipCircle: true, roughness: 0.45, metalness: 0.06 });
    mountSurfaceDecal('ball_rear_decal', ballCore, matRearSpec, [0.15 * S, 0.15 * S], {
        face: '-z', shape: 'circle', offsetUV: [0, 0.115 * S], surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: corePivot
    });

    if (hasDisplayStand) {
        const standGroup = makeGroup('display_stand_group');
        animGroup.add(standGroup);

        const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', makeLatheProfile([
            [0, 0],
            [L.rPlinthBot, 0],
            [L.rPlinthBot, L.plinthH * 0.25],
            [L.rPlinthBot * 0.94, L.plinthH * 0.45],
            [L.rPlinthTop, L.plinthH * 0.85],
            [L.rPlinthTop * 0.92, L.plinthH],
            [0, L.plinthH]
        ], 24), matPlinth));
        standGroup.add(plinthMesh);

        const trimRing = makeMesh('stand_metal_ring', makeLatheProfile([
            [L.rPlinthTop * 0.94, L.plinthH * 0.72],
            [L.rPlinthTop * 1.03, L.plinthH * 0.72],
            [L.rPlinthTop * 1.01, L.plinthH * 0.90],
            [L.rPlinthTop * 0.92, L.plinthH * 0.90]
        ], 24), matMetal);
        const glowRing = makeMesh('stand_glow_ring', new THREE.TorusGeometry(L.rPlinthTop * 0.84, 0.007 * S, 8, 28), matGlow, false);
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.y = L.plinthH + 0.002 * S;
        standGroup.add(trimRing, glowRing);

        const footGeo = makeRoundedBox(0.082 * S, 0.022 * S, 0.082 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const foot = makeMesh(`stand_foot_${i + 1}`, footGeo, matMetal);
            foot.position.set(Math.sin(ang) * L.rPlinthBot * 0.82, 0.011 * S, Math.cos(ang) * L.rPlinthBot * 0.82);
            foot.rotation.y = ang;
            standGroup.add(foot);
        }
        footGeo.dispose();

        const padGeo = makeRoundedBox(0.064 * S, 0.022 * S, 0.048 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI;
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const seatElev = -0.68;
            const rSeat = L.rBall * Math.cos(seatElev);
            const ySeat = L.ballCenterY + L.rBall * Math.sin(seatElev);
            const armPts = [
                [sx * L.rPlinthTop * 0.52, L.plinthH - 0.014 * S, sz * L.rPlinthTop * 0.52],
                [sx * L.rPlinthTop * 0.78, L.plinthH + L.cradleLift * 0.58, sz * L.rPlinthTop * 0.78],
                [sx * (rSeat + 0.012 * S), ySeat, sz * (rSeat + 0.012 * S)]
            ];
            const arm = makeMesh(
                `stand_cradle_arm_${i + 1}`,
                makeTaperedTube(armPts, [0.026 * S, 0.020 * S, 0.016 * S], 12, 8, { profile: 'strap', widthHint: [sz, 0, -sx], capEnds: true }),
                matMetal
            );
            const pad = makeMesh(`stand_cradle_pad_${i + 1}`, padGeo, matRib);
            pad.position.set(sx * (rSeat + 0.002 * S), ySeat + 0.004 * S, sz * (rSeat + 0.002 * S));
            pad.lookAt(0, L.ballCenterY, 0);
            standGroup.add(arm, pad);
        }
        padGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.072 * S, 0.036 * S, 0.009 * S, 2, roleProfile.smoothness)),
            matMetal
        ));
        mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, -0.006 * S, 0], standGroup);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PRO RIBBED 07', w * 0.5, h * 0.38, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('29.5" COMPOSITE', w * 0.5, h * 0.72, w - 48);
        }, {
            width: 512, height: 156, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaque, [0.20 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
        });

        addAutoCollider(standGroup, { name: 'col_display_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rBall + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(corePivot, { name: 'col_basketball_body', type: 'sphere', parentNode: corePivot, layer: 'prop' });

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