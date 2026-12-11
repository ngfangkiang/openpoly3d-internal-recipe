// Asset: plaster_leg_cast | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Orthopedic plaster leg cast showcase with spiral gauze wraps, stockinette cuffs, marker doodles, walking heel & clinical plinth.
export const meta = {
    id: 'plaster_leg_cast',
    name: 'Plaster Leg Cast',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'clinical_orthopedic_model'],
    sceneTags: ['medical', 'orthopedic', 'hospital', 'clinic', 'plaster', 'leg_cast', 'science_edu', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_plaster', options: ['classic_plaster', 'cobalt_fiberglass', 'mint_clinic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        castHeight: { type: 'number', group: 'proportion', default: 0.76, min: 0.56, max: 0.96, step: 0.08 },
        hasWalkingHeel: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Plaster Cast', values: { colorway: 'classic_plaster', accentColor: '', castHeight: 0.76, hasWalkingHeel: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Pediatric Cast', values: { colorway: 'mint_clinic', accentColor: '', castHeight: 0.56, hasWalkingHeel: false, hasPedestal: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Long Fiberglass Cast', values: { colorway: 'cobalt_fiberglass', accentColor: '', castHeight: 0.96, hasWalkingHeel: true, hasPedestal: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Smart Sensor Cast', values: { colorway: 'cobalt_fiberglass', accentColor: '#00E5FF', castHeight: 0.76, hasWalkingHeel: true, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Floor Walking Cast', values: { colorway: 'classic_plaster', accentColor: '#FF9E2C', castHeight: 0.68, hasWalkingHeel: true, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['aluminum_forearm_crutch', 'orthopedic_walking_boot', 'clinic_examination_stool', 'medical_first_aid_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_plaster', 'cobalt_fiberglass', 'mint_clinic'], 'classic_plaster');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const castHeight = clamp(options.castHeight, 0.56, 0.96, 0.76);
    const hasWalkingHeel = options.hasWalkingHeel !== undefined ? Boolean(options.hasWalkingHeel) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, castHeight, hasWalkingHeel, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        classic_plaster: {
            plaster: '#F2EFE9', wrap: '#E6E1D8', cotton: '#FFF8EE',
            strap: '#2F6FD6', rubber: '#2C313A', metal: '#B8C4D0',
            plinth: '#E8EEF2', plinthDark: '#2A313C', glow: '#00E5FF',
            inkPrimary: '#2F6FD6', inkSecondary: '#E0485A'
        },
        cobalt_fiberglass: {
            plaster: '#2F6FD6', wrap: '#255AB3', cotton: '#F5F7FA',
            strap: '#222831', rubber: '#262B33', metal: '#C6D1DC',
            plinth: '#DCE4EC', plinthDark: '#232934', glow: '#00E5FF',
            inkPrimary: '#FFF6E5', inkSecondary: '#FF9E2C'
        },
        mint_clinic: {
            plaster: '#72C2A8', wrap: '#5DAA91', cotton: '#FFF7EB',
            strap: '#355A52', rubber: '#2E363A', metal: '#C8D4DA',
            plinth: '#EAF4F0', plinthDark: '#263432', glow: '#3FB950',
            inkPrimary: '#FFFFFF', inkSecondary: '#FF6B7B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_plaster;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        castH: castHeight * S,
        plinthW: 0.46 * S,
        plinthH: 0.12 * S,
        plinthD: 0.54 * S,
        padH: 0.018 * S,
        heelBlockH: hasWalkingHeel ? 0.044 * S : 0,
        footLen: 0.31 * S,
        footRearZ: -0.105 * S,
        footFrontZ: 0.205 * S,
        footH: 0.135 * S,
        ankleRx: 0.068 * S,
        ankleRz: 0.078 * S,
        calfRx: 0.098 * S,
        calfRz: 0.108 * S,
        topRx: 0.092 * S,
        topRz: 0.098 * S,
        rRivet: 0.014 * S
    });

    const baseY = hasPedestal ? (L.plinthH + L.padH - 0.006 * S) : 0;
    const soleY = baseY + L.heelBlockH;
    const castTopY = soleY + L.castH;

    const matPlaster = makeMat('mat_cast_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'stone', normalScale: 0.45,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0
    });
    const matWrap = makeMat('mat_cast_wrap', 'primary_surface', {
        color: pal.wrap, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.0
    });
    const matCotton = makeMat('mat_cast_cotton', 'cloth_accent', {
        color: pal.cotton, roughness: 0.90, metalness: 0.0,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.6
    });
    const matInnerDark = makeMat('mat_cast_inner', 'secondary_trim', {
        color: '#23262C', roughness: 0.92, metalness: 0.0
    });
    const matStrap = makeMat('mat_cast_strap', 'secondary_trim', {
        color: pal.strap, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'cloth', normalScale: 0.5
    });
    const matRubber = makeMat('mat_cast_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.55
    });
    const matMetal = makeMat('mat_cast_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_cast_plinth', 'primary_surface', {
        color: pal.plinth, roughness: 0.38, metalness: 0.06, hdrClearcoat: 0.45
    });
    const matPlinthDark = makeMat('mat_cast_plinth_dark', 'secondary_trim', {
        color: pal.plinthDark, roughness: 0.80, metalness: 0.08,
        microTexture: true, microKind: 'rubber', normalScale: 0.4
    });
    const matGlow = makeMat('mat_cast_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_plaster;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cast_plaster) matByName.mat_cast_plaster.color.set(p.plaster);
        if (matByName.mat_cast_wrap) matByName.mat_cast_wrap.color.set(p.wrap);
        if (matByName.mat_cast_cotton) matByName.mat_cast_cotton.color.set(p.cotton);
        if (matByName.mat_cast_strap) matByName.mat_cast_strap.color.set(p.strap);
        if (matByName.mat_cast_metal) matByName.mat_cast_metal.color.set(p.metal);
        if (matByName.mat_cast_plinth) matByName.mat_cast_plinth.color.set(p.plinth);
        if (matByName.mat_cast_plinth_dark) matByName.mat_cast_plinth_dark.color.set(p.plinthDark);
        if (matByName.mat_cast_glow) {
            matByName.mat_cast_glow.color.set(g);
            setDayEmissive(matByName.mat_cast_glow, g, 0.28);
            setNightEmissive(matByName.mat_cast_glow, g, 1.50);
        }
    });

    const evalShinSlice = (u) => {
        const t = clamp(u, 0, 1, 0);
        const calfBulge = Math.sin(Math.pow(t, 0.85) * Math.PI);
        const rx = L.ankleRx + (L.calfRx - L.ankleRx) * calfBulge * 0.95 + (L.topRx - L.ankleRx) * t * 0.85;
        const rz = L.ankleRz + (L.calfRz - L.ankleRz) * calfBulge * 0.92 + (L.topRz - L.ankleRz) * t * 0.78;
        const cz = -0.012 * S - 0.018 * S * calfBulge;
        return { rx, rz, cz };
    };

    const makeEllipticalRing = (rx, rz, cy, cz, segs = 20) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rx, cy, cz + Math.sin(a) * rz]);
        }
        return pts;
    };

    // --- 1. Primary Foot Boot Shell (+Z loft) ---
    const footMidY = soleY + L.footH * 0.50;
    const footPath = [
        [0, footMidY + 0.008 * S, L.footRearZ],
        [0, footMidY + 0.002 * S, -0.02 * S],
        [0, footMidY - 0.004 * S, 0.08 * S],
        [0, footMidY - 0.010 * S, L.footFrontZ]
    ];
    const footStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.066 * S, scaleY: 0.064 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.068 * S },
        { t: 0.65, profile: 'circle', scaleX: 0.076 * S, scaleY: 0.062 * S },
        { t: 0.92, profile: 'circle', scaleX: 0.078 * S, scaleY: 0.056 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.072 * S, scaleY: 0.050 * S }
    ];
    const footGeo = makeLoftSurface(footPath, footStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const footMesh = markNamedPart(makeMesh('cast_foot_shell', footGeo, matPlaster));
    animGroup.add(footMesh);

    // Flat reinforced plantar sole plate under foot shell
    const solePlate = makeMesh('cast_sole_plate', makeRoundedBox(0.132 * S, 0.022 * S, 0.275 * S, 0.010 * S, 2, 2.4), matWrap);
    solePlate.position.set(0, soleY + 0.012 * S, 0.042 * S);
    animGroup.add(solePlate);

    // Toe opening: rolled cotton stockinette lip + dark recessed interior liner
    const toeRingPts = [];
    for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        toeRingPts.push([Math.cos(a) * 0.068 * S, footMidY - 0.010 * S + Math.sin(a) * 0.045 * S, L.footFrontZ + 0.004 * S]);
    }
    const toeCuff = markNamedPart(makeMesh('cast_toe_stockinette', makeTaperedTube(toeRingPts, 0.014 * S, 18, 8, { closed: true }), matCotton));
    const toeCavity = makeMesh('cast_toe_cavity', makeRoundedBox(0.112 * S, 0.068 * S, 0.018 * S, 0.018 * S, 2, 2.2), matInnerDark);
    toeCavity.position.set(0, footMidY - 0.010 * S, L.footFrontZ + 0.002 * S);
    animGroup.add(toeCuff, toeCavity);

    // --- 2. Sculpted Ankle Malleolus Transition ---
    const ankleBlob = makeMesh('cast_ankle_bridge', makeSmoothBlob(0.088 * S, {
        wSeg: 16, hSeg: 12, amp: 0.04, freq: 2.2, scaleX: 0.96, scaleY: 1.06, scaleZ: 1.12, seed: 19
    }), matPlaster);
    ankleBlob.position.set(0, soleY + 0.115 * S, -0.015 * S);
    animGroup.add(ankleBlob);

    // --- 3. Vertical Shin & Calf Plaster Shell (+Y loft) ---
    const shinStartY = soleY + 0.095 * S;
    const shinLen = castTopY - shinStartY;
    const shinPath = [];
    const shinStations = [];
    const shinSamples = 6;
    for (let i = 0; i <= shinSamples; i++) {
        const u = i / shinSamples;
        const sl = evalShinSlice(u);
        shinPath.push([0, shinStartY + u * shinLen, sl.cz]);
        shinStations.push({ t: u, profile: 'circle', scaleX: sl.rx, scaleY: sl.rz });
    }
    const shinGeo = makeLoftSurface(shinPath, shinStations, {
        tubularSeg: 22, radialSeg: 20, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const shinMesh = markNamedPart(makeMesh('cast_shin_shell', shinGeo, matPlaster));
    animGroup.add(shinMesh);

    // Top rolled cotton stockinette cuff & recessed dark leg opening (top_down detail)
    const topSlice = evalShinSlice(1.0);
    const topCuffPts = makeEllipticalRing(topSlice.rx + 0.004 * S, topSlice.rz + 0.004 * S, castTopY + 0.006 * S, topSlice.cz, 22);
    const topCuff = markNamedPart(makeMesh('cast_top_stockinette', makeTaperedTube(topCuffPts, 0.017 * S, 22, 8, { closed: true }), matCotton));
    const topInnerCollar = makeMesh('cast_top_liner', makeRoundedBox(topSlice.rx * 1.62, 0.022 * S, topSlice.rz * 1.62, 0.036 * S, 2, 2.2), matInnerDark);
    topInnerCollar.position.set(0, castTopY - 0.004 * S, topSlice.cz);
    animGroup.add(topCuff, topInnerCollar);

    // --- 4. Secondary Layering: Spiral Plaster Gauze Wrap & Overlap Bandages ---
    const spiralStartY = shinStartY + 0.03 * S;
    const spiralEndY = castTopY - 0.03 * S;
    const spiralGeo = wrapRibbonOnSurface((y) => {
        const u = clamp((y - shinStartY) / shinLen, 0, 1, 0.5);
        const sl = evalShinSlice(u);
        return (sl.rx + sl.rz) * 0.5;
    }, spiralStartY, spiralEndY, {
        turns: 4.5, samples: 44, thickness: 0.007 * S, width: 0.052 * S, embed: 0.0035 * S, profile: 'strap'
    });
    const spiralWrap = markNamedPart(makeMesh('cast_spiral_bandage', spiralGeo, matWrap));
    spiralWrap.position.set(0, 0, -0.020 * S);
    animGroup.add(spiralWrap);

    const bandFracs = [0.16, 0.50, 0.84];
    for (let i = 0; i < bandFracs.length; i++) {
        const u = bandFracs[i];
        const sl = evalShinSlice(u);
        const by = shinStartY + u * shinLen;
        const pts = makeEllipticalRing(sl.rx + 0.003 * S, sl.rz + 0.003 * S, by, sl.cz, 18);
        const band = makeMesh(`cast_gauze_collar_${i + 1}`, makeTaperedTube(pts, 0.009 * S, 18, 6, { closed: true, profile: 'strap' }), matWrap);
        band.rotation.set((rand() - 0.5) * 0.07, 0, (rand() - 0.5) * 0.07);
        animGroup.add(band);
    }

    // Figure-8 ankle/arch plaster reinforcement wrap (front + Achilles detail)
    const archWrapPts = [
        [0, soleY + 0.115 * S, 0.105 * S],
        [0.078 * S, soleY + 0.095 * S, 0.045 * S],
        [0.072 * S, soleY + 0.135 * S, -0.065 * S],
        [0, soleY + 0.165 * S, -0.095 * S],
        [-0.072 * S, soleY + 0.135 * S, -0.065 * S],
        [-0.078 * S, soleY + 0.095 * S, 0.045 * S]
    ];
    const archWrap = markNamedPart(makeMesh('cast_ankle_figure8_wrap', makeTaperedTube(archWrapPts, 0.011 * S, 22, 6, { closed: true, profile: 'strap' }), matWrap));
    animGroup.add(archWrap);

    // Rear Achilles seam overlap ridge & twin ventilation studs (back_34 polish)
    const rearSeamPts = [
        [0, shinStartY + 0.05 * S, evalShinSlice(0.08).cz - evalShinSlice(0.08).rz - 0.002 * S],
        [0, shinStartY + 0.50 * shinLen, evalShinSlice(0.50).cz - evalShinSlice(0.50).rz - 0.003 * S],
        [0, castTopY - 0.04 * S, evalShinSlice(0.94).cz - evalShinSlice(0.94).rz - 0.002 * S]
    ];
    const rearSeam = makeMesh('cast_rear_seam_ridge', makeTaperedTube(rearSeamPts, [0.012 * S, 0.014 * S, 0.011 * S], 12, 6, { profile: 'd_trim' }), matWrap);
    animGroup.add(rearSeam);

    const ventGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.008 * S, 8);
    for (const sy of [0.34, 0.72]) {
        const sl = evalShinSlice(sy);
        const vent = makeMesh(`cast_rear_vent_${sy > 0.5 ? 'top' : 'bot'}`, ventGeo, matMetal);
        vent.rotation.x = Math.PI * 0.5;
        vent.position.set(0, shinStartY + sy * shinLen, sl.cz - sl.rz - 0.004 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // --- 5. Hand-Drawn "Get Well!" Marker Signatures & Doodle Decals ---
    const matDoodleFront = makeCanvasDecal('mat_cast_doodle_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.save();
        ctx2d.translate(w * 0.5, h * 0.24);
        ctx2d.rotate(-0.10);
        ctx2d.fillStyle = pal.inkSecondary;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GET WELL!', 0, 0, w * 0.82);
        ctx2d.restore();

        // Marker underline scribble
        ctx2d.strokeStyle = pal.inkPrimary;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.36);
        ctx2d.quadraticCurveTo(w * 0.50, h * 0.31, w * 0.82, h * 0.37);
        ctx2d.stroke();

        // Cheerful drawn star & bandage cross
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? 52 : 24;
            const sx = w * 0.30 + Math.cos(ang) * rad;
            const sy = h * 0.62 + Math.sin(ang) * rad;
            if (i === 0) ctx2d.moveTo(sx, sy); else ctx2d.lineTo(sx, sy);
        }
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = pal.inkSecondary;
        ctx2d.fillRect(w * 0.62, h * 0.53, 66, 22);
        ctx2d.fillRect(w * 0.68, h * 0.47, 22, 66);

        ctx2d.fillStyle = pal.inkPrimary;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SOON! ★', w * 0.52, h * 0.84, w * 0.78);
    }, { width: 512, height: 512, transparent: true, alphaTest: 0.25, roughness: 0.78 });

    mountSurfaceDecal('cast_front_doodles', shinMesh, matDoodleFront, [0.135 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.008 * S, strictOffset: true, conformToSurface: 'auto',
        offsetUV: [0, 0.02 * S], parent: animGroup
    });

    const matDoodleSide = makeCanvasDecal('mat_cast_doodle_side', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.inkPrimary;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.42, 82, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.inkPrimary;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.42, h * 0.38, 12, 0, Math.PI * 2);
        ctx2d.arc(w * 0.58, h * 0.38, 12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.44, 42, 0.2, Math.PI - 0.2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.inkSecondary;
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BIONIC LEG', w * 0.5, h * 0.78, w * 0.82);
    }, { width: 256, height: 256, transparent: true, alphaTest: 0.25, roughness: 0.78 });

    mountSurfaceDecal('cast_side_doodles', shinMesh, matDoodleSide, [0.12 * S, 0.12 * S], {
        face: '+x', surfaceOffset: 0.008 * S, strictOffset: true, conformToSurface: 'auto',
        offsetUV: [0, -0.02 * S], parent: animGroup
    });

    // --- 6. Asymmetric Smart Orthopedic Sensor Pod (core_pivot) ---
    const sensorSlice = evalShinSlice(0.76);
    const sensorY = shinStartY + 0.76 * shinLen;
    const sensorX = -(sensorSlice.rx + 0.010 * S);
    const sensorZ = sensorSlice.cz + 0.022 * S;
    const sensorHousing = markNamedPart(makeMesh('cast_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.068 * S, 0.044 * S, 0.008 * S, 2, 2.5)), matPlinthDark));
    sensorHousing.position.set(sensorX, sensorY, sensorZ);
    sensorHousing.rotation.y = 0.24;
    animGroup.add(sensorHousing);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [sensorX - 0.015 * S, sensorY, sensorZ + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sensorLed = makeMesh('cast_sensor_led', makeRoundedBox(0.008 * S, 0.036 * S, 0.014 * S, 0.003 * S, 1, 2.4), matGlow, false);
    sensorLed.rotation.y = 0.24;
    corePivot.add(sensorLed);

    // --- 7. Structure Knob 1: Rubber Rocker Walking Heel, Side Splints & Velcro Straps ---
    if (hasWalkingHeel) {
        const rocker = markNamedPart(makeMesh('cast_walking_heel', makeRoundedBox(0.118 * S, L.heelBlockH, 0.145 * S, 0.014 * S, 2, 2.3), matRubber));
        rocker.position.set(0, baseY + L.heelBlockH * 0.5, 0.015 * S);
        animGroup.add(rocker);

        for (let t = -1; t <= 1; t++) {
            const lug = makeMesh(`cast_heel_tread_${t + 2}`, makeRoundedBox(0.104 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.4), matPlinthDark);
            lug.position.set(0, baseY + 0.004 * S, 0.015 * S + t * 0.040 * S);
            animGroup.add(lug);
        }

        const hingeDiscGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.014 * S, 12);
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        const topSplintY = shinStartY + 0.68 * shinLen;
        const topSplintSlice = evalShinSlice(0.68);
        const ankleY = soleY + 0.12 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const botX = sgn * 0.068 * S;
            const midX = sgn * (L.ankleRx + 0.016 * S);
            const upX = sgn * (topSplintSlice.rx + 0.014 * S);

            makeStrutBetween(`cast_splint_low_${tag}`, [botX, baseY + L.heelBlockH * 0.7, 0.012 * S], [midX, ankleY, -0.014 * S], 0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
            makeStrutBetween(`cast_splint_up_${tag}`, [midX, ankleY, -0.014 * S], [upX, topSplintY, topSplintSlice.cz], 0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

            const disc = markNamedPart(makeMesh(`cast_ankle_hinge_${tag}`, hingeDiscGeo, matMetal));
            disc.rotation.z = Math.PI * 0.5;
            disc.position.set(midX, ankleY, -0.014 * S);
            const riv = makeMesh(`cast_ankle_rivet_${tag}`, rivetGeo, matPlinthDark);
            riv.position.set(midX + sgn * 0.008 * S, ankleY, -0.014 * S);
            animGroup.add(disc, riv);
        }
        hingeDiscGeo.dispose();
        rivetGeo.dispose();

        // Dual stabilization straps + metallic clasp buckles
        const strapSpecs = [
            { tag: 'upper', u: 0.66 },
            { tag: 'lower', u: 0.30 }
        ];
        for (const st of strapSpecs) {
            const sl = evalShinSlice(st.u);
            const sy = shinStartY + st.u * shinLen;
            const strapPts = makeEllipticalRing(sl.rx + 0.012 * S, sl.rz + 0.012 * S, sy, sl.cz, 20);
            const strapMesh = markNamedPart(makeMesh(`cast_strap_${st.tag}`, makeTaperedTube(strapPts, 0.012 * S, 20, 6, { closed: true, profile: 'strap' }), matStrap));
            const buckle = makeMesh(`cast_buckle_${st.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.016 * S, 0.005 * S, 2, 2.5)), matMetal);
            buckle.position.set(0, sy, sl.cz + sl.rz + 0.018 * S);
            animGroup.add(strapMesh, buckle);
        }
    }

    // --- 8. Structure Knob 2: Clinical Showcase Plinth & Spec Plaque ---
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('cast_clinical_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0.03 * S);
        animGroup.add(plinth);

        const pad = makeMesh('cast_plinth_pad', makeRecessedPanel(L.plinthW * 0.84, L.padH * 1.4, L.plinthD * 0.84, 0.020 * S, 0.008 * S, 0.006 * S, { upAxis: '+y' }), matPlinthDark);
        pad.position.set(0, L.plinthH + L.padH * 0.45, 0.03 * S);
        animGroup.add(pad);

        const ledStrip = makeMesh('cast_plinth_led', makeRoundedBox(L.plinthW * 0.62, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, L.plinthH - 0.018 * S, 0.03 * S + L.plinthD * 0.5 + 0.002 * S);
        animGroup.add(ledStrip);

        const rearVent = makeMesh('cast_plinth_rear_vent', makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.54, 0.026 * S, 0.018 * S, 0.014 * S, 0.005 * S), matPlinthDark);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.50, 0.03 * S - L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearVent);

        const footGeo = makeRoundedBox(0.068 * S, 0.020 * S, 0.068 * S, 0.008 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`cast_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.38), 0.010 * S, 0.03 * S + sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('cast_spec_plaque_bezel', makeRoundedBox(0.26 * S, 0.068 * S, 0.028 * S, 0.008 * S, 2, 2.6), matPlinthDark));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, -0.008 * S, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cast_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#131922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('ORTHO-CAST II', 28, h * 0.44, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('PLASTER IMMOBILIZER', 28, h * 0.76, w - 56);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('cast_spec_plaque_face', plaqueBezel, matPlaque, [0.225 * S, 0.050 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, castTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_plaster_cast_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}