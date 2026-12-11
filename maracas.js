// Asset: maracas | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pair of stylized vinyl-chibi painted percussion maracas with optional wooden display cradle & bead collars.

export const meta = {
    id: 'maracas',
    name: 'Artisan Fiesta Maracas',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['percussion_instrument', 'handheld_pair', 'stage_prop'],
    sceneTags: ['maracas', 'percussion', 'music', 'instrument', 'stage', 'latin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fiesta_sunset', options: ['fiesta_sunset', 'tropical_jade', 'midnight_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gourdFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasBeadCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fiesta Sunset Pair', values: { colorway: 'fiesta_sunset', accentColor: '', gourdFullness: 1.0, hasDisplayStand: true, hasBeadCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stage Pair', values: { colorway: 'tropical_jade', accentColor: '', gourdFullness: 0.84, hasDisplayStand: false, hasBeadCollar: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Carnival Pair', values: { colorway: 'fiesta_sunset', accentColor: '', gourdFullness: 1.20, hasDisplayStand: true, hasBeadCollar: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Neon Stage Glow', values: { colorway: 'midnight_gold', accentColor: '#00E5FF', gourdFullness: 1.05, hasDisplayStand: true, hasBeadCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Loose Beaded Pair', values: { colorway: 'tropical_jade', accentColor: '#FF9E2C', gourdFullness: 1.12, hasDisplayStand: false, hasBeadCollar: true, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['bongo_drums', 'acoustic_guitar', 'tambourine_set', 'stage_microphone_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fiesta_sunset', 'tropical_jade', 'midnight_gold'], 'fiesta_sunset');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gourdFullness = clamp(options.gourdFullness, 0.82, 1.22, 1.0);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasBeadCollar = options.hasBeadCollar !== undefined ? Boolean(options.hasBeadCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, gourdFullness, hasDisplayStand, hasBeadCollar, nightMode, scale: S });

    inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fiesta_sunset: {
            gourd: '#D9433B', band: '#F5B82E', wood: '#8B5A32', standWood: '#5E3B20',
            grip: '#4A2E1B', brass: '#D4A24C', velvet: '#2E5B4E', rubber: '#2B3038', glow: '#FF9E2C'
        },
        tropical_jade: {
            gourd: '#2E8B6E', band: '#F27D42', wood: '#A87444', standWood: '#6E4726',
            grip: '#5A3A22', brass: '#D8B25C', velvet: '#C93B4B', rubber: '#2C313A', glow: '#FFE14D'
        },
        midnight_gold: {
            gourd: '#263654', band: '#D95B43', wood: '#6B482B', standWood: '#2E333E',
            grip: '#332824', brass: '#E0B458', velvet: '#6B2D48', rubber: '#1F232A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fiesta_sunset;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gourdH: 0.178 * S,
        rGourd: 0.068 * gourdFullness * S,
        gourdBellyY: 0.178 * 0.56 * S,
        handleLen: 0.168 * S,
        rHandle: 0.0155 * S,
        rPommel: 0.0225 * S,
        rFerrule: 0.0215 * S,
        rBead: 0.0105 * S,
        standW: 0.36 * S,
        standBaseH: 0.036 * S,
        standD: 0.21 * S,
        rFoot: 0.018 * S,
        footH: 0.012 * S
    });

    const matGourd = makeMat('mat_maraca_gourd', 'primary_surface', {
        color: pal.gourd, roughness: 0.36, metalness: 0.04, clearcoat: 0.38, clearcoatRoughness: 0.24
    });
    const matBand = makeMat('mat_maraca_band', 'secondary_trim', {
        color: pal.band, roughness: 0.42, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.30
    });
    const matWood = makeMat('mat_maraca_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02
    });
    const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.standWood, roughness: 0.74, metalness: 0.02
    });
    const matGrip = makeMat('mat_maraca_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_maraca_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_maraca_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_maraca_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const motifDecalMat = makeCanvasDecal('mat_maraca_motif', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.45;
        ctx2d.fillStyle = pal.band;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.velvet;
        ctx2d.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            const rr = i % 2 === 0 ? rOuter * 0.78 : rOuter * 0.48;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.20, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fiesta_sunset;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maraca_gourd) matByName.mat_maraca_gourd.color.set(p.gourd);
        if (matByName.mat_maraca_band) matByName.mat_maraca_band.color.set(p.band);
        if (matByName.mat_maraca_wood) matByName.mat_maraca_wood.color.set(p.wood);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
        if (matByName.mat_maraca_grip) matByName.mat_maraca_grip.color.set(p.grip);
        if (matByName.mat_maraca_brass) matByName.mat_maraca_brass.color.set(p.brass);
        if (matByName.mat_maraca_velvet) matByName.mat_maraca_velvet.color.set(p.velvet);
        if (matByName.mat_maraca_glow) {
            matByName.mat_maraca_glow.color.set(g);
            setDayEmissive(matByName.mat_maraca_glow, g, 0.22);
            setNightEmissive(matByName.mat_maraca_glow, g, 1.45);
        }
        if (matByName.mat_maraca_motif) {
            setDayEmissive(matByName.mat_maraca_motif, g, 0.08);
            setNightEmissive(matByName.mat_maraca_motif, g, 0.45);
        }
    });

    const evalGourdR = (u) => {
        if (u <= 0) return L.rFerrule * 0.92;
        if (u >= 1) return 0;
        const bell = Math.sin(Math.pow(u, 0.78) * Math.PI);
        const taper = 0.22 + 0.78 * Math.pow(u, 0.35);
        return Math.max(L.rFerrule * 0.92 * (1 - u), L.rGourd * bell * taper);
    };

    const gourdPts = [[0, 0]];
    const gSteps = 14;
    for (let i = 0; i <= gSteps; i++) {
        const u = i / gSteps;
        gourdPts.push([evalGourdR(u), u * L.gourdH]);
    }
    gourdPts.push([0, L.gourdH]);
    const gourdGeo = makeLatheProfile(gourdPts, lodSeg(20, 12));

    const bandPts = [[0, L.gourdH * 0.41]];
    for (let i = 0; i <= 6; i++) {
        const u = 0.41 + (i / 6) * 0.24;
        bandPts.push([evalGourdR(u) + 0.0042 * S, u * L.gourdH]);
    }
    bandPts.push([0, L.gourdH * 0.65]);
    const bandGeo = makeLatheProfile(bandPts, lodSeg(20, 12));

    const finialGeo = makeLatheProfile([
        [0, -0.004 * S], [0.015 * S, -0.004 * S], [0.017 * S, 0.004 * S],
        [0.011 * S, 0.012 * S], [0, 0.014 * S]
    ], lodSeg(12, 8));

    const ferruleGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rHandle * 1.06, -0.022 * S], [L.rFerrule, -0.010 * S],
        [L.rFerrule * 1.12, 0.004 * S], [L.rFerrule * 1.02, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(14, 10));

    const handleGeo = makeLatheProfile([
        [0, -L.handleLen],
        [L.rPommel * 0.68, -L.handleLen],
        [L.rPommel, -L.handleLen + 0.014 * S],
        [L.rPommel * 0.92, -L.handleLen + 0.030 * S],
        [L.rHandle * 0.96, -L.handleLen * 0.68],
        [L.rHandle * 1.14, -L.handleLen * 0.44],
        [L.rHandle * 0.98, -0.028 * S],
        [L.rHandle * 0.95, -0.010 * S],
        [0, -0.010 * S]
    ], lodSeg(14, 10));

    const pommelCapGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rPommel * 0.72, -0.006 * S],
        [L.rPommel * 0.84, 0.006 * S], [0, 0.008 * S]
    ], lodSeg(12, 8));

    const gripWrapGeo = wrapRibbonOnSurface(
        (y) => {
            const t = clamp((y + L.handleLen * 0.72) / (L.handleLen * 0.46), 0, 1, 0.5);
            return L.rHandle * (0.98 + 0.16 * Math.sin(t * Math.PI));
        },
        -L.handleLen * 0.72, -L.handleLen * 0.26,
        { turns: 3.5, samples: 40, thickness: 0.0038 * S, width: 0.0115 * S, embed: 0.0012 * S, profile: 'strap' }
    );

    const ringLowGeo = new THREE.TorusGeometry(evalGourdR(0.40) + 0.0015 * S, 0.0042 * S, 6, lodSeg(18, 12));
    const ringHighGeo = new THREE.TorusGeometry(evalGourdR(0.66) + 0.0015 * S, 0.0042 * S, 6, lodSeg(18, 12));
    const studGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    const eyeletGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
    const beadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
    const beadCordGeo = new THREE.TorusGeometry(L.rFerrule + L.rBead * 0.82, 0.0030 * S, 6, 16);
    const wristLoopGeo = makeTaperedTube([
        [0, 0, 0],
        [0.016 * S, -0.022 * S, 0.006 * S],
        [0.012 * S, -0.052 * S, 0.012 * S],
        [-0.012 * S, -0.052 * S, 0.012 * S],
        [-0.016 * S, -0.022 * S, 0.006 * S],
        [0, 0, 0]
    ], 0.0036 * S, 18, 6, { profile: 'round' });

    const maracaGroups = [];
    for (const side of ['l', 'r']) {
        const grp = markNamedPart(makeGroup(`maraca_${side}_assembly`));
        const gourdMesh = markNamedPart(makeMesh(`maraca_${side}_gourd`, gourdGeo, matGourd));
        const bandMesh = makeMesh(`maraca_${side}_belly_band`, bandGeo, matBand);
        const finialMesh = makeMesh(`maraca_${side}_finial`, finialGeo, matBrass);
        finialMesh.position.set(0, L.gourdH - 0.002 * S, 0);

        const ringLow = makeMesh(`maraca_${side}_ring_low`, ringLowGeo, matBrass);
        ringLow.rotation.x = Math.PI * 0.5;
        ringLow.position.set(0, L.gourdH * 0.40, 0);

        const ringHigh = makeMesh(`maraca_${side}_ring_high`, ringHighGeo, matBrass);
        ringHigh.rotation.x = Math.PI * 0.5;
        ringHigh.position.set(0, L.gourdH * 0.66, 0);

        const ferruleMesh = markNamedPart(makeMesh(`maraca_${side}_ferrule`, ferruleGeo, matBrass));
        const handleMesh = markNamedPart(makeMesh(`maraca_${side}_handle`, handleGeo, matWood));
        const gripMesh = makeMesh(`maraca_${side}_grip_wrap`, gripWrapGeo, matGrip);

        const pommelCap = makeMesh(`maraca_${side}_pommel_cap`, pommelCapGeo, matBrass);
        pommelCap.position.set(0, -L.handleLen - 0.001 * S, 0);

        const pommelEyelet = makeMesh(`maraca_${side}_pommel_eyelet`, eyeletGeo, matBrass);
        pommelEyelet.position.set(0, -L.handleLen - 0.012 * S, 0);

        grp.add(gourdMesh, bandMesh, finialMesh, ringLow, ringHigh, ferruleMesh, handleMesh, gripMesh, pommelCap, pommelEyelet);

        const studY = L.gourdH * 0.79;
        const studR = evalGourdR(0.79) - 0.0012 * S;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + (side === 'l' ? 0 : Math.PI / 6);
            const stud = makeMesh(`maraca_${side}_stud_${i}`, studGeo, i % 2 === 0 ? matBrass : matGlow, false);
            stud.position.set(Math.cos(ang) * studR, studY, Math.sin(ang) * studR);
            grp.add(stud);
        }

        const decalDiam = Math.min(L.rGourd * 1.02, L.gourdH * 0.36);
        mountSurfaceDecal(`maraca_${side}_motif_front`, bandMesh, motifDecalMat, [decalDiam, decalDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: grp
        });
        mountSurfaceDecal(`maraca_${side}_motif_back`, bandMesh, motifDecalMat, [decalDiam, decalDiam], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: grp
        });

        if (hasBeadCollar) {
            const beadRingY = -0.004 * S;
            const rBeadOrbit = L.rFerrule + L.rBead * 0.82;
            const beadCord = makeMesh(`maraca_${side}_bead_cord`, beadCordGeo, matVelvet);
            beadCord.rotation.x = Math.PI * 0.5;
            beadCord.position.set(0, beadRingY, 0);
            grp.add(beadCord);

            for (let b = 0; b < 8; b++) {
                const ang = (b / 8) * Math.PI * 2;
                const bMat = b % 2 === 0 ? matBand : matVelvet;
                const bead = makeMesh(`maraca_${side}_collar_bead_${b}`, beadGeo, bMat);
                bead.position.set(Math.cos(ang) * rBeadOrbit, beadRingY, Math.sin(ang) * rBeadOrbit);
                grp.add(bead);
            }

            const wristLoop = makeMesh(`maraca_${side}_wrist_cord`, wristLoopGeo, matVelvet);
            wristLoop.position.set(0, -L.handleLen - 0.018 * S, 0);
            const cordBead = makeMesh(`maraca_${side}_cord_bead`, beadGeo, matBrass);
            cordBead.scale.setScalar(0.75);
            cordBead.position.set(0, -L.handleLen - 0.070 * S, 0.012 * S);
            grp.add(wristLoop, cordBead);
        }

        animGroup.add(grp);
        maracaGroups.push({ side, grp });
    }

    gourdGeo.dispose(); bandGeo.dispose(); finialGeo.dispose(); ferruleGeo.dispose();
    handleGeo.dispose(); pommelCapGeo.dispose(); gripWrapGeo.dispose();
    ringLowGeo.dispose(); ringHighGeo.dispose(); studGeo.dispose();
    eyeletGeo.dispose(); beadGeo.dispose(); beadCordGeo.dispose(); wristLoopGeo.dispose();

    const plinthTopY = L.footH + L.standBaseH;
    if (hasDisplayStand) {
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.014 * S, 2, 2.5));
        const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matStandWood));
        plinthMesh.position.set(0, L.footH + L.standBaseH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trayGeo = makeRecessedPanel(L.standW * 0.88, 0.014 * S, L.standD * 0.78, 0.016 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
        const trayMesh = markNamedPart(makeMesh('stand_velvet_tray', trayGeo, matVelvet));
        trayMesh.position.set(0, plinthTopY + 0.005 * S, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.86, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.standW * 0.5 - 0.036 * S), 0, sz * (L.standD * 0.5 - 0.032 * S));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const ledGeo = makeRoundedBox(L.standW * 0.62, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.5);
        const ledBar = makeMesh('stand_accent_led', ledGeo, matGlow, false);
        ledBar.position.set(0, L.footH + 0.008 * S, L.standD * 0.5 + 0.002 * S);
        animGroup.add(ledBar);
        ledGeo.dispose();

        const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.024 * S, 0.010 * S, 0.003 * S, 1, 2.5));
        const plaqueFrame = markNamedPart(makeMesh('stand_brass_plaque', plaqueFrameGeo, matBrass));
        mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.003 * S, [0, 0.004 * S, 0], animGroup);
        plaqueFrameGeo.dispose();

        const plaqueDecalMat = makeCanvasDecal('mat_stand_plaque_text', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B2218';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FIESTA PERCUSSION', w * 0.5, h * 0.52, w - 36);
        }, { width: 256, height: 64, transparent: false, roughness: 0.30, metalness: 0.40 });
        mountSurfaceDecal('stand_plaque_label', plaqueFrame, plaqueDecalMat, [0.112 * S, 0.019 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPanelGeo = makeRecessedPanel(L.standW * 0.66, L.standBaseH * 0.62, 0.012 * S, 0.009 * S, 0.006 * S, 0.003 * S);
        const rearPanel = makeMesh('stand_rear_badge_panel', rearPanelGeo, matBrass);
        rearPanel.rotation.y = Math.PI;
        rearPanel.position.set(0, L.footH + L.standBaseH * 0.52, -L.standD * 0.5 - 0.001 * S);
        animGroup.add(rearPanel);
        rearPanelGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.standBaseH * 0.72, 0.014 * S, 0.004 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            const br = makeMesh(`stand_rear_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
            br.position.set(sx * (L.standW * 0.42), L.footH + L.standBaseH * 0.52, -L.standD * 0.5 - 0.001 * S);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const tiltX = 0.56;
        const ferruleY = plinthTopY + 0.145 * S;
        const ferruleZ = 0.014 * S;

        for (const { side, grp } of maracaGroups) {
            const sgn = side === 'l' ? 1 : -1;
            const rollZ = -sgn * 0.16;
            const yawY = sgn * 0.10;
            const baseX = sgn * (0.088 * S);

            grp.position.set(baseX, ferruleY, ferruleZ);
            grp.rotation.set(tiltX, yawY, rollZ);
            grp.updateMatrixWorld(true);

            const frontPt = new THREE.Vector3(0, -0.006 * S, 0).applyEuler(grp.rotation).add(grp.position);
            const rearPt = new THREE.Vector3(0, -L.handleLen * 0.72, 0).applyEuler(grp.rotation).add(grp.position);

            const makeCradleYoke = (tag, pt, rSeat) => {
                const yokeH = Math.max(0.028 * S, pt.y - rSeat - plinthTopY + 0.012 * S);
                const wHalf = rSeat + 0.013 * S;
                const notchR = rSeat + 0.002 * S;
                const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
                    [-wHalf, 0], [wHalf, 0],
                    [wHalf, yokeH + notchR * 0.75],
                    [notchR, yokeH + notchR * 0.75],
                    [notchR * 0.72, yokeH + notchR * 0.18],
                    [0, yokeH],
                    [-notchR * 0.72, yokeH + notchR * 0.18],
                    [-notchR, yokeH + notchR * 0.75],
                    [-wHalf, yokeH + notchR * 0.75]
                ], 0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }));
                const yoke = makeMesh(`stand_yoke_${side}_${tag}`, yokeGeo, matStandWood);
                yoke.position.set(pt.x, plinthTopY - 0.004 * S, pt.z);
                yoke.rotation.y = yawY;
                animGroup.add(yoke);
                yokeGeo.dispose();

                const padGeo = makeRoundedBox(notchR * 1.45, 0.007 * S, 0.026 * S, 0.003 * S, 1, 2.5);
                const pad = makeMesh(`stand_pad_${side}_${tag}`, padGeo, matRubber);
                pad.position.set(pt.x, plinthTopY - 0.004 * S + yokeH + 0.001 * S, pt.z);
                pad.rotation.y = yawY;
                animGroup.add(pad);
                padGeo.dispose();
            };

            makeCradleYoke('front', frontPt, L.rFerrule * 1.04);
            makeCradleYoke('rear', rearPt, L.rHandle * 1.05);
        }

        addSocket('tabletop_center', animGroup, [0, plinthTopY + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    } else {
        const span = L.gourdBellyY + L.handleLen - L.rPommel;
        const pitchUp = Math.asin(clamp((L.rGourd - L.rPommel) / span, 0.05, 0.45, 0.20));
        const lowGourd = L.gourdBellyY * Math.sin(pitchUp) - L.rGourd;
        const lowPommel = -(L.handleLen - L.rPommel) * Math.sin(pitchUp) - L.rPommel;
        const yFloorLift = -Math.min(lowGourd, lowPommel);

        for (const { side, grp } of maracaGroups) {
            const sgn = side === 'l' ? 1 : -1;
            const sepX = sgn * (L.rGourd * 1.18 + 0.012 * S);
            const sepZ = sgn * 0.018 * S;
            grp.position.set(sepX, yFloorLift, sepZ);
            grp.rotation.order = 'YXZ';
            grp.rotation.set(Math.PI * 0.5 - pitchUp, -sgn * 0.24, sgn * 0.15);
        }
    }

    for (const { side, grp } of maracaGroups) {
        addSocket(`grip_${side}`, grp, [0, -L.handleLen * 0.48, 0], [0, 0, 0], { provides: 'tool' });
    }

    addAutoCollider(animGroup, { name: 'col_maracas_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: hasDisplayStand ? 'bottom-only' : 'auto-bottom', rigMetrics: {}
    });
}