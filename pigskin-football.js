// Asset: pigskin_football | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Prolate Pebbled Leather Football + Display Cradle

export const meta = {
    id: 'pigskin_football',
    name: 'Pigskin Football',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_equipment'],
    sceneTags: ['football', 'pigskin', 'sports', 'leather', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_pigskin', options: ['classic_pigskin', 'vintage_saddle', 'championship_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        laceCount: { type: 'number', group: 'structure', default: 8, min: 6, max: 10, step: 2 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasEndStripes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Pigskin Showcase', values: { colorway: 'classic_pigskin', accentColor: '', laceCount: 8, hasDisplayStand: true, hasEndStripes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Game Ball Only', values: { colorway: 'vintage_saddle', accentColor: '', laceCount: 6, hasDisplayStand: false, hasEndStripes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Championship Edition', values: { colorway: 'championship_gold', accentColor: '', laceCount: 10, hasDisplayStand: true, hasEndStripes: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Stadium Night Display', values: { colorway: 'classic_pigskin', accentColor: '#FF9E2C', laceCount: 8, hasDisplayStand: true, hasEndStripes: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Vintage Collegiate Ball', values: { colorway: 'vintage_saddle', accentColor: '#D4A24C', laceCount: 10, hasDisplayStand: false, hasEndStripes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['leather_basketball', 'pro_baseball_glove', 'stadium_trophy_cup', 'vintage_boxing_gloves'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_pigskin', 'vintage_saddle', 'championship_gold'], 'classic_pigskin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const laceCount = clampInt(options.laceCount, 6, 10, 8);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasEndStripes = options.hasEndStripes !== undefined ? Boolean(options.hasEndStripes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, laceCount, hasDisplayStand, hasEndStripes, nightMode, scale: S });

    const PALETTES = {
        classic_pigskin: { leather: '#7C3F21', seam: '#4E2411', lace: '#F7F3EA', stripe: '#F7F3EA', metal: '#D4A24C', plinth: '#262A32', glow: '#FF9E2C' },
        vintage_saddle: { leather: '#9B5B32', seam: '#633519', lace: '#EDE0C8', stripe: '#EFE4CE', metal: '#B89048', plinth: '#3B281B', glow: '#FFB84D' },
        championship_gold: { leather: '#5E2F1B', seam: '#3A1A0D', lace: '#FFF8E8', stripe: '#E4B854', metal: '#E4B854', plinth: '#1E222B', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_pigskin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const halfL = 0.54 * S;
    const rMid = 0.31 * S;
    const plinthH = 0.14 * S;
    const footH = 0.024 * S;
    const cradleLift = 0.15 * S;
    const ballCenterY = hasDisplayStand ? (footH + plinthH + cradleLift + rMid) : rMid;

    const L = strictLayout({
        S,
        halfL,
        rMid,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.44 * S,
        footH,
        cradleLift,
        ballCenterY,
        laceHalfSpan: 0.27 * S,
        laceHalfW: 0.044 * S,
        rLaceCord: 0.0085 * S,
        rSeam: 0.0062 * S,
        rEyelet: 0.010 * S,
        prongX: 0.25 * S
    });

    const evalBallRadius = (x) => {
        const u = Math.min(1, Math.max(-1, x / L.halfL));
        const base = Math.max(0, 1 - u * u);
        return L.rMid * Math.pow(base, 0.62);
    };

    const matLeather = makeMat('mat_pigskin_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.62, metalness: 0.03,
        microKind: 'leather', normalScale: 0.85, hdrClearcoat: 0.16, hdrClearcoatRoughness: 0.45
    });
    const matSeam = makeMat('mat_pigskin_seam', 'secondary_trim', {
        color: pal.seam, roughness: 0.74, metalness: 0.02, microKind: 'leather', normalScale: 0.55
    });
    const matLace = makeMat('mat_pigskin_lace', 'cloth_accent', {
        color: pal.lace, roughness: 0.56, metalness: 0.02, microKind: 'leather', normalScale: 0.45
    });
    const matStripe = makeMat('mat_pigskin_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.50, metalness: 0.05, microKind: 'leather', normalScale: 0.35
    });
    const matMetal = makeMat('mat_pigskin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_pigskin_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber', normalScale: 0.45
    });
    const matValve = makeMat('mat_pigskin_valve', 'secondary_trim', {
        color: '#23272E', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_pigskin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_pigskin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pigskin_leather) matByName.mat_pigskin_leather.color.set(p.leather);
        if (matByName.mat_pigskin_seam) matByName.mat_pigskin_seam.color.set(p.seam);
        if (matByName.mat_pigskin_lace) matByName.mat_pigskin_lace.color.set(p.lace);
        if (matByName.mat_pigskin_stripe) matByName.mat_pigskin_stripe.color.set(p.stripe);
        if (matByName.mat_pigskin_metal) matByName.mat_pigskin_metal.color.set(p.metal);
        if (matByName.mat_pigskin_plinth) matByName.mat_pigskin_plinth.color.set(p.plinth);
        if (matByName.mat_pigskin_glow) {
            matByName.mat_pigskin_glow.color.set(g);
            setDayEmissive(matByName.mat_pigskin_glow, g, 0.25);
            setNightEmissive(matByName.mat_pigskin_glow, g, 1.45);
        }
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ballOffset = makeOffsetGroup(corePivot, 'football_pose_offset', { rot: [0.28, 0, 0], pos: [0, 0, 0] });

    const bodyPairs = [[0, -L.halfL]];
    const profileSteps = 26;
    for (let i = 1; i < profileSteps; i++) {
        const t = i / profileSteps;
        const x = -L.halfL + t * (2 * L.halfL);
        bodyPairs.push([evalBallRadius(x), x]);
    }
    bodyPairs.push([0, L.halfL]);
    const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(32, 18));
    const ballBody = markNamedPart(makeMesh('football_body', bodyGeo, matLeather));
    ballBody.rotation.z = -Math.PI * 0.5;
    ballOffset.add(ballBody);

    for (const sx of [-1, 1]) {
        const tipPairs = [];
        const xInner = sx * L.halfL * 0.87;
        const xTip = sx * (L.halfL + 0.005 * S);
        const rInner = evalBallRadius(xInner);
        if (sx < 0) {
            tipPairs.push([0, xTip]);
            for (let i = 1; i <= 4; i++) {
                const x = -L.halfL + (i / 4) * (L.halfL * 0.13);
                tipPairs.push([evalBallRadius(x) + 0.005 * S, x]);
            }
            tipPairs.push([rInner - 0.003 * S, xInner + 0.004 * S]);
            tipPairs.push([0, xInner + 0.004 * S]);
        } else {
            tipPairs.push([0, xInner - 0.004 * S]);
            tipPairs.push([rInner - 0.003 * S, xInner - 0.004 * S]);
            for (let i = 0; i < 4; i++) {
                const x = xInner + (i / 4) * (L.halfL * 0.13);
                tipPairs.push([evalBallRadius(x) + 0.005 * S, x]);
            }
            tipPairs.push([0, xTip]);
        }
        const tipCap = markNamedPart(makeMesh(`football_tip_cap_${sx < 0 ? 'l' : 'r'}`, makeLatheProfile(tipPairs, lodSeg(18, 12)), matSeam));
        tipCap.rotation.z = -Math.PI * 0.5;
        ballOffset.add(tipCap);
    }

    const seamAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (let si = 0; si < seamAngles.length; si++) {
        const ang = seamAngles[si];
        const pts = [];
        const segs = 14;
        for (let k = 0; k <= segs; k++) {
            const u = -0.89 + (k / segs) * 1.78;
            const x = u * L.halfL;
            const r = evalBallRadius(x) + 0.0025 * S;
            pts.push([x, Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        const seamMesh = makeMesh(`football_seam_${si}`, makeTaperedTube(pts, L.rSeam, lodSeg(16, 10), 6, { capEnds: true }), matSeam);
        ballOffset.add(seamMesh);
    }

    if (hasEndStripes) {
        const stripeBounds = [
            [0.62, 0.685],
            [0.725, 0.785]
        ];
        for (const sx of [-1, 1]) {
            for (let bi = 0; bi < stripeBounds.length; bi++) {
                const uA = sx * stripeBounds[bi][0];
                const uB = sx * stripeBounds[bi][1];
                const x0 = Math.min(uA, uB) * L.halfL;
                const x1 = Math.max(uA, uB) * L.halfL;
                const xMid = (x0 + x1) * 0.5;
                const step = 0.0055 * S;
                const pairs = [
                    [evalBallRadius(x0) - 0.003 * S, x0],
                    [evalBallRadius(x0 + 0.004 * S) + step, x0 + 0.004 * S],
                    [evalBallRadius(xMid) + step, xMid],
                    [evalBallRadius(x1 - 0.004 * S) + step, x1 - 0.004 * S],
                    [evalBallRadius(x1) - 0.003 * S, x1]
                ];
                const stripeMesh = markNamedPart(makeMesh(`football_stripe_${sx < 0 ? 'l' : 'r'}_${bi}`, makeLatheProfile(pairs, lodSeg(28, 16)), matStripe));
                stripeMesh.rotation.z = -Math.PI * 0.5;
                ballOffset.add(stripeMesh);
            }
        }
    }

    const laceStripPts = [];
    for (let k = 0; k <= 10; k++) {
        const x = -L.laceHalfSpan * 1.18 + (k / 10) * (L.laceHalfSpan * 2.36);
        laceStripPts.push([x, evalBallRadius(x) + 0.003 * S, 0]);
    }
    const laceStrip = markNamedPart(makeMesh(
        'football_lace_strip',
        makeTaperedTube(laceStripPts, L.laceHalfW * 1.15, lodSeg(14, 10), 8, { profile: 'strap', aspect: 0.24, widthHint: [0, 0, 1], capEnds: true }),
        matSeam
    ));
    ballOffset.add(laceStrip);

    const centerCordPts = [];
    for (let k = 0; k <= 10; k++) {
        const x = -L.laceHalfSpan * 1.06 + (k / 10) * (L.laceHalfSpan * 2.12);
        centerCordPts.push([x, evalBallRadius(x) + 0.014 * S, 0]);
    }
    const centerCord = markNamedPart(makeMesh(
        'football_lace_center_cord',
        makeTaperedTube(centerCordPts, L.rLaceCord, lodSeg(14, 10), 6, { capEnds: true }),
        matLace
    ));
    ballOffset.add(centerCord);

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0032 * S, 6, 10);
    for (let i = 0; i < laceCount; i++) {
        const frac = laceCount > 1 ? (i / (laceCount - 1)) : 0.5;
        const x = -L.laceHalfSpan + frac * (2 * L.laceHalfSpan);
        const rSurf = evalBallRadius(x);
        const halfW = L.laceHalfW;
        const edgeY = Math.sqrt(Math.max(0.001, rSurf * rSurf - halfW * halfW));
        const lacePts = [
            [x, edgeY - 0.004 * S, -halfW],
            [x, edgeY + 0.015 * S, -halfW * 0.58],
            [x, rSurf + 0.025 * S, 0],
            [x, edgeY + 0.015 * S, halfW * 0.58],
            [x, edgeY - 0.004 * S, halfW]
        ];
        const crossLace = makeMesh(
            `football_lace_bar_${i}`,
            makeTaperedTube(lacePts, L.rLaceCord * 0.96, 8, 6, { capEnds: true }),
            matLace
        );
        ballOffset.add(crossLace);

        for (const sz of [-1, 1]) {
            const eyelet = makeMesh(`football_eyelet_${sz < 0 ? 'b' : 'f'}_${i}`, eyeletGeo, matMetal);
            eyelet.position.set(x, edgeY + 0.004 * S, sz * halfW);
            eyelet.rotation.x = Math.PI * 0.5 + sz * 0.16;
            ballOffset.add(eyelet);
        }
    }
    eyeletGeo.dispose();

    const valveX = -0.16 * L.halfL;
    const valveAng = Math.PI * 1.28;
    const rValveSurf = evalBallRadius(valveX);
    const valveDirY = Math.cos(valveAng);
    const valveDirZ = Math.sin(valveAng);
    const valveRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 6, 14);
    const valveGrommet = markNamedPart(makeMesh('football_valve_grommet', valveRingGeo, matValve));
    valveGrommet.position.set(valveX, valveDirY * (rValveSurf - 0.002 * S), valveDirZ * (rValveSurf - 0.002 * S));
    valveGrommet.lookAt(valveX, valveDirY * (rValveSurf + 0.1), valveDirZ * (rValveSurf + 0.1));
    valveRingGeo.dispose();

    const valveCoreGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.014 * S, 8);
    const valveCore = makeMesh('football_valve_core', valveCoreGeo, matMetal);
    valveCore.position.set(valveX, valveDirY * (rValveSurf - 0.004 * S), valveDirZ * (rValveSurf - 0.004 * S));
    valveCore.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, valveDirY, valveDirZ).normalize());
    valveCoreGeo.dispose();
    ballOffset.add(valveGrommet, valveCore);

    const matBrandDecal = makeCanvasDecal('mat_pigskin_brand_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8C678';
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.roundRect(22, 22, w - 44, h - 44, 24);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F7E7BE';
        ctx2d.font = 'bold 62px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PRO PIGSKIN', w * 0.5, h * 0.42, w - 88);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 28px Arial, sans-serif';
        ctx2d.fillText('OFFICIAL GAME BALL • EST. 1920', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 224, roughness: 0.48, metalness: 0.18, transparent: true });
    mountSurfaceDecal('football_brand_decal', ballBody, matBrandDecal, [0.34 * S, 0.15 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        conformSegX: 10,
        conformSegY: 6,
        parent: ballOffset
    });

    let plinth = null;
    if (hasDisplayStand) {
        plinth = markNamedPart(makeMesh(
            'stand_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTopRim = makeMesh(
            'stand_plinth_top_rim',
            makeRoundedBox(L.plinthW - 0.056 * S, 0.022 * S, L.plinthD - 0.056 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        plinthTopRim.position.set(0, L.footH + L.plinthH + 0.008 * S, 0);
        animGroup.add(plinthTopRim);

        const footGeo = makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx < 0 ? 'l' : 'r'}_${sz < 0 ? 'b' : 'f'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const glowStrip = makeMesh(
            'stand_glow_strip',
            makeRoundedBox(L.plinthW * 0.64, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        );
        mountOnBounds(glowStrip, plinth, '+z', 0.006 * S, [0, -L.plinthH * 0.34, 0], animGroup);

        const plaqueHousing = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0.010 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_pigskin_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px Arial, sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PIGSKIN PRO SERIES', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px Arial, sans-serif';
            ctx2d.fillText('FULL-GRAIN PEBBLED LEATHER', w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 152,
            transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh(
            'stand_rear_plate',
            makeRecessedPanel(L.plinthW * 0.48, L.plinthH * 0.58, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S),
            matMetal
        );
        rearPlate.rotation.y = Math.PI;
        mountOnBounds(rearPlate, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);

        const rAtProng = evalBallRadius(L.prongX);
        const cradleBotY = L.ballCenterY - rAtProng - 0.010 * S;
        const plinthTopY = L.footH + L.plinthH;
        const padGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.044 * S, 0.008 * S, 2, 2.4);

        for (const sx of [-1, 1]) {
            const px = sx * L.prongX;
            const postPts = [
                [px, plinthTopY - 0.018 * S, 0],
                [px, cradleBotY + 0.012 * S, 0]
            ];
            const cradlePost = markNamedPart(makeMesh(
                `stand_cradle_post_${sx < 0 ? 'l' : 'r'}`,
                makeTaperedTube(postPts, [0.028 * S, 0.022 * S], 6, 10, { capEnds: true }),
                matMetal
            ));
            animGroup.add(cradlePost);

            const collar = makeMesh(
                `stand_cradle_collar_${sx < 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness),
                matPlinth
            );
            collar.position.set(px, plinthTopY + 0.016 * S, 0);
            animGroup.add(collar);

            const arcPts = [];
            const arcSteps = 10;
            const maxArcDeg = 46;
            for (let k = 0; k <= arcSteps; k++) {
                const deg = -maxArcDeg + (k / arcSteps) * (2 * maxArcDeg);
                const rad = (deg * Math.PI) / 180;
                const rCup = rAtProng + 0.010 * S;
                arcPts.push([px, L.ballCenterY - Math.cos(rad) * rCup, Math.sin(rad) * rCup]);
            }
            const cradleArc = markNamedPart(makeMesh(
                `stand_cradle_arm_${sx < 0 ? 'l' : 'r'}`,
                makeTaperedTube(arcPts, 0.018 * S, 12, 8, { profile: 'strap', aspect: 0.65, widthHint: [1, 0, 0], capEnds: true }),
                matMetal
            ));
            animGroup.add(cradleArc);

            for (const sz of [-1, 1]) {
                const padRad = (sz * 34 * Math.PI) / 180;
                const rPad = rAtProng + 0.002 * S;
                const pad = makeMesh(`stand_cradle_pad_${sx < 0 ? 'l' : 'r'}_${sz < 0 ? 'b' : 'f'}`, padGeo, matPlinth);
                pad.position.set(px, L.ballCenterY - Math.cos(padRad) * rPad, Math.sin(padRad) * rPad);
                pad.rotation.x = padRad;
                animGroup.add(pad);
            }
        }
        padGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rMid + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider(corePivot, { name: 'col_pigskin_ball', type: 'capsule', axis: 'x', parentNode: corePivot, layer: 'prop' });
    if (plinth) {
        addAutoCollider(plinth, { name: 'col_pigskin_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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