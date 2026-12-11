// Asset: orthopedic_cast_leg | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Clinical Orthopedic Walking Cast

export const meta = {
    id: 'orthopedic_cast_leg',
    name: 'Orthopedic Cast Leg',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'medical_model', 'orthopedic_cast'],
    sceneTags: ['orthopedic', 'cast', 'leg', 'medical', 'clinic', 'hospital', 'science_edu', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'plaster_white', options: ['plaster_white', 'clinic_cobalt', 'mint_fiberglass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        castHeight: { type: 'number', group: 'proportion', default: 0.88, min: 0.72, max: 1.04, step: 0.08 },
        strapCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Plaster Cast', values: { colorway: 'plaster_white', accentColor: '', castHeight: 0.88, strapCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Ankle Walker', values: { colorway: 'mint_fiberglass', accentColor: '', castHeight: 0.72, strapCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall Cobalt Clinical', values: { colorway: 'clinic_cobalt', accentColor: '', castHeight: 1.04, strapCount: 4, hasPedestal: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Sensor Telemetry', values: { colorway: 'clinic_cobalt', accentColor: '#00E5FF', castHeight: 0.96, strapCount: 3, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Freestanding Mint Boot', values: { colorway: 'mint_fiberglass', accentColor: '#FF9E2C', castHeight: 0.80, strapCount: 4, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_crutches_pair', 'hospital_iv_stand', 'clinical_wheelchair', 'anatomy_skeleton_display'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['plaster_white', 'clinic_cobalt', 'mint_fiberglass'], 'plaster_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const castHeight = clamp(options.castHeight, 0.72, 1.04, 0.88);
    const strapCount = clampInt(options.strapCount, 2, 4, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, castHeight, strapCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        plaster_white: { cast: '#EFECE6', wrap: '#F7F5F0', liner: '#FFFDF8', strap: '#3A4656', rubber: '#2B3038', metal: '#B8C4D0', plinth: '#232832', ink: '#2F6FD6', glow: '#00E5FF' },
        clinic_cobalt: { cast: '#2F6FD6', wrap: '#3F82E8', liner: '#EEF5FB', strap: '#222A36', rubber: '#262B33', metal: '#C6D2DE', plinth: '#1E242E', ink: '#FFF6E5', glow: '#00E5FF' },
        mint_fiberglass: { cast: '#48A98E', wrap: '#5CC0A4', liner: '#F4FBF8', strap: '#2E3A44', rubber: '#2A3036', metal: '#D0DCE6', plinth: '#242D30', ink: '#1E3430', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.plaster_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.62 * S,
        plinthH: hasPedestal ? 0.11 * S : 0,
        plinthD: 0.74 * S,
        soleH: 0.072 * S,
        castH: castHeight * S,
        footLen: 0.56 * S,
        footW: 0.24 * S,
        rAnkleX: 0.106 * S,
        rAnkleZ: 0.118 * S,
        rCalfX: 0.142 * S,
        rCalfZ: 0.158 * S,
        rTopX: 0.146 * S,
        rTopZ: 0.156 * S,
        heelZ: -0.19 * S,
        toeZ: 0.35 * S,
        shaftZ: -0.04 * S,
        strutW: 0.026 * S,
        rHub: 0.044 * S
    });

    const baseY = L.plinthH;
    const soleTopY = baseY + L.soleH;
    const ankleY = soleTopY + 0.14 * S;
    const topY = soleTopY + L.castH;

    const matCast = makeMat('mat_cast_plaster', 'primary_surface', {
        color: pal.cast, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWrap = makeMat('mat_cast_wrap', 'primary_surface', {
        color: pal.wrap, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLiner = makeMat('mat_cast_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matStrap = makeMat('mat_cast_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_cast_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_cast_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_cast_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.78, metalness: 0.06, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cast_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });
    const matCavity = makeMat('mat_cast_cavity', 'secondary_trim', {
        color: '#1A1F28', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_cast_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.plaster_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cast_plaster) matByName.mat_cast_plaster.color.set(p.cast);
        if (matByName.mat_cast_wrap) matByName.mat_cast_wrap.color.set(p.wrap);
        if (matByName.mat_cast_liner) matByName.mat_cast_liner.color.set(p.liner);
        if (matByName.mat_cast_strap) matByName.mat_cast_strap.color.set(p.strap);
        if (matByName.mat_cast_metal) matByName.mat_cast_metal.color.set(p.metal);
        if (matByName.mat_cast_glow) {
            matByName.mat_cast_glow.color.set(g);
            setDayEmissive(matByName.mat_cast_glow, g, 0.25);
            setNightEmissive(matByName.mat_cast_glow, g, 1.45);
        }
    });

    // Optional Clinical Showcase Pedestal
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('cast_clinical_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0.05 * S);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.011 * S, 0.05 * S + sz * (L.plinthD * 0.39));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTrim = makeMesh('plinth_led_strip', makeRoundedBox(L.plinthW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        plinthTrim.position.set(0, L.plinthH - 0.016 * S, 0.05 * S + L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(plinthTrim);

        const plaqueBezel = markNamedPart(makeMesh('plinth_spec_bezel', makeRoundedBox(0.30 * S, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, -0.008 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cast_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121822';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ORTHO-CAST', 34, h * 0.40, w - 120);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px monospace';
            ctx2d.fillText('LOWER LIMB IMMOBILIZER', 34, h * 0.74, w - 70);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('plinth_spec_face', plaqueBezel, matPlaque, [0.26 * S, 0.052 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh('plinth_rear_port', makeRecessedPanel(0.24 * S, 0.056 * S, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S), matMetal);
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, L.plinthH * 0.5, 0.05 * S - L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearPlate);
    }

    // Rocker-Bottom Rubber Walking Sole (Side profile extruded along X)
    const solePts = [
        [L.heelZ - 0.01 * S, 0.024 * S],
        [L.heelZ + 0.05 * S, 0.0],
        [0.08 * S, 0.0],
        [L.toeZ - 0.06 * S, 0.008 * S],
        [L.toeZ + 0.015 * S, 0.036 * S],
        [L.toeZ + 0.008 * S, L.soleH + 0.014 * S],
        [0.06 * S, L.soleH + 0.008 * S],
        [L.heelZ - 0.012 * S, L.soleH + 0.016 * S]
    ];
    const soleGeo = makeBeveledExtrude(solePts, L.footW + 0.024 * S, 0.014 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const soleMesh = markNamedPart(makeMesh('cast_rocker_sole', soleGeo, matRubber));
    soleMesh.position.set(0, baseY, 0);
    animGroup.add(soleMesh);
    soleGeo.dispose();

    const cleatGeo = makeRoundedBox(L.footW + 0.008 * S, 0.016 * S, 0.044 * S, 0.006 * S, 1, 2.4);
    for (const [idx, cz] of [-0.11 * S, -0.02 * S, 0.08 * S, 0.18 * S].entries()) {
        const cleat = makeMesh(`sole_tread_cleat_${idx + 1}`, cleatGeo, matRubber);
        cleat.position.set(0, baseY + 0.008 * S, cz);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // Anatomical Foot & Instep Cast Shell (Lofted along +Z)
    const footPath = [
        [0, soleTopY + 0.095 * S, L.heelZ + 0.01 * S],
        [0, soleTopY + 0.105 * S, L.shaftZ],
        [0, soleTopY + 0.092 * S, 0.12 * S],
        [0, soleTopY + 0.072 * S, 0.24 * S],
        [0, soleTopY + 0.060 * S, L.toeZ - 0.03 * S]
    ];
    const footStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rAnkleX * 0.96, scaleY: 0.092 * S },
        { t: 0.28, profile: 'circle', scaleX: L.rAnkleX * 1.06, scaleY: 0.112 * S },
        { t: 0.62, profile: 'circle', scaleX: L.footW * 0.50, scaleY: 0.090 * S },
        { t: 0.88, profile: 'circle', scaleX: L.footW * 0.52, scaleY: 0.070 * S },
        { t: 1.00, profile: 'circle', scaleX: L.footW * 0.47, scaleY: 0.058 * S }
    ];
    const footGeo = makeLoftSurface(footPath, footStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const footShell = markNamedPart(makeMesh('cast_foot_shell', footGeo, matCast));
    animGroup.add(footShell);
    footGeo.dispose();

    // Open Toe-Window Cotton Rim & Recessed Toe Liner
    const toeRimGeo = new THREE.TorusGeometry(L.footW * 0.44, 0.020 * S, 10, 20);
    const toeRim = markNamedPart(makeMesh('cast_toe_cotton_rim', toeRimGeo, matLiner));
    toeRim.scale.set(1.04, 0.58, 0.85);
    toeRim.position.set(0, soleTopY + 0.060 * S, L.toeZ - 0.025 * S);
    animGroup.add(toeRim);
    toeRimGeo.dispose();

    const toeSockGeo = makeRoundedBox(L.footW * 0.72, 0.078 * S, 0.075 * S, 0.032 * S, 2, 2.2);
    const toeSock = makeMesh('cast_toe_liner_pad', toeSockGeo, matLiner);
    toeSock.position.set(0, soleTopY + 0.056 * S, L.toeZ - 0.008 * S);
    animGroup.add(toeSock);
    toeSockGeo.dispose();

    // Main Lower-Leg Cast Shaft (Lofted along anatomical vertical curve)
    const shaftBotY = soleTopY + 0.07 * S;
    const shaftSpan = topY - shaftBotY;
    const shaftPath = [
        [0, shaftBotY, L.shaftZ + 0.005 * S],
        [0, shaftBotY + shaftSpan * 0.25, L.shaftZ - 0.004 * S],
        [0, shaftBotY + shaftSpan * 0.58, L.shaftZ - 0.018 * S],
        [0, shaftBotY + shaftSpan * 0.86, L.shaftZ - 0.006 * S],
        [0, topY, L.shaftZ + 0.004 * S]
    ];
    const shaftStations = [
        { t: 0.00, profile: 'circle', scaleX: L.rAnkleX * 1.04, scaleY: L.rAnkleZ * 1.06 },
        { t: 0.22, profile: 'circle', scaleX: L.rAnkleX * 1.00, scaleY: L.rAnkleZ * 1.02 },
        { t: 0.56, profile: 'circle', scaleX: L.rCalfX, scaleY: L.rCalfZ },
        { t: 0.86, profile: 'circle', scaleX: L.rTopX * 0.98, scaleY: L.rTopZ * 0.97 },
        { t: 1.00, profile: 'circle', scaleX: L.rTopX * 1.04, scaleY: L.rTopZ * 1.03 }
    ];
    const shaftGeo = makeLoftSurface(shaftPath, shaftStations, {
        tubularSeg: 20, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const shaftShell = markNamedPart(makeMesh('cast_leg_shaft', shaftGeo, matCast));
    animGroup.add(shaftShell);
    shaftGeo.dispose();

    // Top Rolled Cotton Stockinette Cuff & Hollow Inner Cavity (Top-Down Polish)
    const cuffRimGeo = makeLatheProfile([
        [0, 0.0],
        [L.rTopX * 0.78, 0.0],
        [L.rTopX * 0.82, 0.032 * S],
        [L.rTopX * 0.96, 0.044 * S],
        [L.rTopX * 1.11, 0.032 * S],
        [L.rTopX * 1.10, 0.006 * S],
        [L.rTopX * 0.98, -0.016 * S],
        [0, -0.016 * S]
    ], 20, [1.0, 1.0, L.rTopZ / L.rTopX]);
    const cuffRim = markNamedPart(makeMesh('cast_top_cotton_cuff', cuffRimGeo, matLiner));
    cuffRim.position.set(0, topY - 0.008 * S, L.shaftZ + 0.004 * S);
    animGroup.add(cuffRim);
    cuffRimGeo.dispose();

    const cavityGeo = makeLatheProfile([
        [0, -0.025 * S],
        [L.rTopX * 0.72, -0.025 * S],
        [L.rTopX * 0.76, 0.020 * S],
        [0, 0.020 * S]
    ], 16, [1.0, 1.0, L.rTopZ / L.rTopX]);
    const cavityMesh = makeMesh('cast_inner_leg_cavity', cavityGeo, matCavity);
    cavityMesh.position.set(0, topY + 0.006 * S, L.shaftZ + 0.004 * S);
    animGroup.add(cavityMesh);
    cavityGeo.dispose();

    // Helical Plaster/Fiberglass Bandage Wrap Ridges
    const evalCastRadius = (_y, t) => {
        const rBase = t < 0.25
            ? L.rAnkleZ * (1.02 - 0.02 * (t / 0.25))
            : t < 0.60
                ? L.rAnkleZ + (L.rCalfZ - L.rAnkleZ) * ((t - 0.25) / 0.35)
                : L.rCalfZ + (L.rTopZ - L.rCalfZ) * ((t - 0.60) / 0.40);
        return rBase * 0.965;
    };
    const helixGeo = wrapRibbonOnSurface(evalCastRadius, ankleY + 0.04 * S, topY - 0.045 * S, {
        turns: 4.5, samples: 44, thickness: 0.013 * S, width: 0.068 * S, embed: 0.004 * S, profile: 'strap'
    });
    const helixMesh = markNamedPart(makeMesh('cast_bandage_helix', helixGeo, matWrap));
    helixMesh.position.set(0, 0, L.shaftZ - 0.006 * S);
    animGroup.add(helixMesh);
    helixGeo.dispose();

    // Instep Figure-8 Ankle Plaster Cross-Wraps
    for (const sgn of [-1, 1]) {
        const crossPts = [
            [sgn * L.rAnkleX * 1.02, ankleY + 0.06 * S, L.shaftZ - 0.03 * S],
            [sgn * L.rAnkleX * 0.82, ankleY + 0.01 * S, 0.05 * S],
            [0, soleTopY + 0.145 * S, 0.12 * S],
            [-sgn * L.footW * 0.48, soleTopY + 0.08 * S, 0.15 * S],
            [-sgn * L.footW * 0.46, soleTopY + 0.02 * S, 0.12 * S]
        ];
        const crossGeo = makeTaperedTube(crossPts, 0.012 * S, 12, 8, {
            profile: 'strap', aspect: 2.6, normalHint: [0, 1, 0]
        });
        animGroup.add(makeMesh(`cast_instep_wrap_${sgn > 0 ? 'l' : 'r'}`, crossGeo, matWrap));
        crossGeo.dispose();
    }

    // Rear Calf Ventilation Spine & Heel Bumper (Back 3/4 Polish)
    const heelBumper = markNamedPart(makeMesh('cast_heel_bumper', makeRoundedBox(L.footW * 0.82, 0.11 * S, 0.055 * S, 0.022 * S, 2, 2.3), matRubber));
    heelBumper.position.set(0, soleTopY + 0.058 * S, L.heelZ - 0.004 * S);
    animGroup.add(heelBumper);

    const rearSpineH = (topY - ankleY) * 0.82;
    const rearSpine = markNamedPart(makeMesh('cast_rear_spine', makeRecessedPanel(0.086 * S, rearSpineH, 0.032 * S, 0.016 * S, 0.014 * S, 0.006 * S), matStrap));
    rearSpine.rotation.y = Math.PI;
    rearSpine.position.set(0, ankleY + rearSpineH * 0.5 + 0.03 * S, L.shaftZ - L.rCalfZ - 0.006 * S);
    animGroup.add(rearSpine);

    // Medial & Lateral Brushed-Aluminum Orthopedic Side Struts + Ankle Hinge Hubs
    const hubGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rHub, -0.018 * S],
        [L.rHub, 0.012 * S],
        [L.rHub * 0.72, 0.020 * S],
        [0, 0.020 * S]
    ], 14);
    const collarGeo = makeRoundedBox(0.034 * S, 0.044 * S, 0.068 * S, 0.009 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sxBot = sgn * (L.rAnkleX + 0.022 * S);
        const sxTop = sgn * (L.rTopX + 0.016 * S);
        const sz = L.shaftZ + 0.004 * S;

        const hub = markNamedPart(makeMesh(`ankle_hinge_hub_${tag}`, hubGeo, matMetal));
        hub.position.set(sxBot, ankleY, sz);
        hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(hub);

        makeStrutBetween(
            `ortho_side_strut_${tag}`,
            [sxBot, soleTopY + 0.02 * S, sz],
            [sxTop, topY - 0.045 * S, sz],
            [L.strutW * 0.65, L.strutW * 0.58],
            matMetal,
            { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
        );

        const topCollar = makeMesh(`ortho_strut_clamp_${tag}`, bakeConvexEdgeHighlight(collarGeo), matStrap);
        topCollar.position.set(sxTop - sgn * 0.006 * S, topY - 0.075 * S, sz);
        animGroup.add(topCollar);
    }
    hubGeo.dispose();
    collarGeo.dispose();

    // Asymmetric Lateral Smart Recovery Telemetry Sensor Pod (core_pivot)
    const sensorX = L.rAnkleX + 0.046 * S;
    const sensorZ = L.shaftZ + 0.004 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [sensorX, ankleY, sensorZ], {
        role: 'energy_core', order: 'XYZ', axes: ['x'],
        idleMotion: { spinRpm: 0, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const podBezelGeo = makeLatheProfile([
        [0, -0.012 * S], [0.036 * S, -0.012 * S], [0.038 * S, 0.010 * S],
        [0.030 * S, 0.016 * S], [0, 0.016 * S]
    ], 16);
    const podBezel = makeMesh('sensor_pod_bezel', podBezelGeo, matMetal);
    podBezel.rotation.z = -Math.PI * 0.5;
    const podRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 8, 18);
    const podRing = makeMesh('sensor_pod_led_ring', podRingGeo, matGlow, false);
    podRing.rotation.y = Math.PI * 0.5;
    podRing.position.set(0.015 * S, 0, 0);
    const podLensGeo = new THREE.SphereGeometry(0.024 * S, 12, 8);
    const podLens = makeMesh('sensor_pod_glass', podLensGeo, matGlass, false);
    podLens.scale.set(0.35, 1.0, 1.0);
    podLens.position.set(0.014 * S, 0, 0);
    corePivot.add(podBezel, podRing, podLens);
    podBezelGeo.dispose(); podRingGeo.dispose(); podLensGeo.dispose();

    // Parametric Velcro Immobilization Straps + Asymmetric Metal D-Ring Buckles (strapCount = 2..4)
    const buckleGeo = makeRoundedBox(0.022 * S, 0.052 * S, 0.046 * S, 0.006 * S, 2, 2.5);
    const tabGeo = makeRoundedBox(0.018 * S, 0.044 * S, 0.062 * S, 0.006 * S, 2, 2.4);
    const studGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const strapStartY = ankleY + 0.11 * S;
    const strapEndY = topY - 0.10 * S;

    for (let i = 0; i < strapCount; i++) {
        const frac = strapCount === 1 ? 0.5 : i / (strapCount - 1);
        const sy = strapStartY + (strapEndY - strapStartY) * frac;
        const rx = (L.rAnkleX + (L.rTopX - L.rAnkleX) * (0.35 + 0.65 * frac)) + 0.018 * S;
        const rz = (L.rAnkleZ + (L.rTopZ - L.rAnkleZ) * (0.35 + 0.65 * frac)) + 0.014 * S;
        const szCenter = L.shaftZ - 0.006 * S;

        const strapPts = [];
        const arcSegs = 12;
        for (let a = 0; a <= arcSegs; a++) {
            const ang = -Math.PI * 0.52 + (Math.PI * 1.04) * (a / arcSegs);
            strapPts.push([
                Math.sin(ang) * rx,
                sy,
                szCenter + Math.cos(ang) * rz
            ]);
        }
        const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 14, 8, {
            profile: 'strap', aspect: 3.1, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh(`cast_strap_${i + 1}`, strapGeo, matStrap)));
        strapGeo.dispose();

        // Lateral (+X) brushed aluminum D-ring buckle
        const buckle = makeMesh(`cast_buckle_${i + 1}`, bakeConvexEdgeHighlight(buckleGeo), matMetal);
        buckle.position.set(rx + 0.004 * S, sy, szCenter + 0.012 * S);
        animGroup.add(buckle);

        // Medial (-X) Velcro fold-back grip tab + rivet stud
        const tab = makeMesh(`cast_velcro_tab_${i + 1}`, tabGeo, matStrap);
        tab.position.set(-rx - 0.003 * S, sy, szCenter + 0.022 * S);
        const stud = makeMesh(`cast_strap_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(-rx - 0.010 * S, sy, szCenter + 0.036 * S);
        animGroup.add(tab, stud);
    }
    buckleGeo.dispose(); tabGeo.dispose(); studGeo.dispose();

    // Hand-Drawn Get-Well Signatures & Doodles Decal on Front Shin Cast
    const matDoodle = makeCanvasDecal('mat_cast_doodle_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.30);
        ctx2d.rotate(-0.14);
        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GET WELL!', 0, 0, w * 0.84);
        ctx2d.restore();

        // Red heart doodle
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.30, h * 0.62, 26, 0, Math.PI * 2);
        ctx2d.arc(w * 0.42, h * 0.62, 26, 0, Math.PI * 2);
        ctx2d.moveTo(w * 0.21, h * 0.66);
        ctx2d.lineTo(w * 0.36, h * 0.84);
        ctx2d.lineTo(w * 0.51, h * 0.66);
        ctx2d.fill();

        // Gold star doodle
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        for (let k = 0; k < 10; k++) {
            const rad = k % 2 === 0 ? 34 : 15;
            const ang = -Math.PI * 0.5 + (k * Math.PI) / 5;
            const px = w * 0.72 + Math.cos(ang) * rad;
            const py = h * 0.68 + Math.sin(ang) * rad;
            if (k === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();

        // Signature scribble wave
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 8;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.16, h * 0.90);
        ctx2d.quadraticCurveTo(w * 0.38, h * 0.82, w * 0.56, h * 0.90);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.96, w * 0.84, h * 0.86);
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.0 });

    mountSurfaceDecal('cast_shin_signatures', shaftShell, matDoodle, [0.16 * S, 0.19 * S], {
        face: '+z', surfaceOffset: 0.0055 * S, offsetUV: [0, 0.04 * S], conformToSurface: 'auto', parent: animGroup
    });

    // Clinical Sizing Stencil Decal on Rear Calf Spine
    const matRearTag = makeCanvasDecal('mat_cast_rear_tag', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MED-L', w * 0.5, h * 0.36, w - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('ISO-13485', w * 0.5, h * 0.72, w - 32);
    }, { width: 256, height: 160, transparent: false, roughness: 0.55, metalness: 0.08 });

    mountSurfaceDecal('cast_rear_size_tag', rearSpine, matRearTag, [0.056 * S, 0.040 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.06 * S], parent: animGroup
    });

    addSocket('label_anchor', animGroup, [0, topY + 0.14 * S, L.shaftZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_orthopedic_cast_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}