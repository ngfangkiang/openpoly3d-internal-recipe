// Asset: concertina_hexagonal | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'concertina_hexagonal',
    name: 'Hexagonal Concertina',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'expanding_bellows', 'display_prop'],
    sceneTags: ['music', 'instrument', 'concertina', 'accordion', 'hexagonal', 'folk', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rosewood_brass', options: ['rosewood_brass', 'ebony_silver', 'walnut_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellowsFolds: { type: 'integer', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.30, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Victorian Rosewood', values: { colorway: 'rosewood_brass', accentColor: '', bellowsFolds: 5, hasDisplayStand: true, openAmount: 0.30, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Tabletop Folk', values: { colorway: 'walnut_copper', accentColor: '', bellowsFolds: 4, hasDisplayStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Concert Ebony', values: { colorway: 'ebony_silver', accentColor: '', bellowsFolds: 7, hasDisplayStand: true, openAmount: 0.90, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Folk Session', values: { colorway: 'rosewood_brass', accentColor: '#FF9E2C', bellowsFolds: 6, hasDisplayStand: true, openAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tabletop Silver Open', values: { colorway: 'ebony_silver', accentColor: '#00E5FF', bellowsFolds: 5, hasDisplayStand: false, openAmount: 0.60, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vintage_metronome_pyramid', 'acoustic_guitar_stand', 'brass_gramophone_horn', 'orchestra_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rosewood_brass', 'ebony_silver', 'walnut_copper'], 'rosewood_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellowsFolds = clampInt(options.bellowsFolds, 4, 7, 5);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bellowsFolds, hasDisplayStand, openAmount, nightMode, scale: S });

    const PALETTES = {
        rosewood_brass: {
            wood: '#6B2D26', bellows: '#4A1F24', hardware: '#D4A24C',
            pearl: '#F7F1E3', strap: '#5A3A22', velvet: '#265C4B',
            tape: '#E0B55E', glow: '#FF9E2C'
        },
        ebony_silver: {
            wood: '#2A2E35', bellows: '#232B3A', hardware: '#C6D0DC',
            pearl: '#FFF9EE', strap: '#383C44', velvet: '#8C2636',
            tape: '#D6DFE8', glow: '#00E5FF'
        },
        walnut_copper: {
            wood: '#9C6B3F', bellows: '#2E523A', hardware: '#C97A4A',
            pearl: '#F4E9D2', strap: '#6E4726', velvet: '#2B3F5E',
            tape: '#DFA06A', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rosewood_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const SQRT3_2 = Math.sqrt(3) * 0.5;
    const rHex = 0.165 * S;
    const hexFlatH = rHex * SQRT3_2;
    const footH = 0.022 * S;
    const plinthH = 0.042 * S;
    const yokeLift = 0.046 * S;
    const closedHalfSpan = (0.048 + bellowsFolds * 0.011) * S;
    const maxSlide = (0.045 + bellowsFolds * 0.012) * S;
    const curHalfSpan = closedHalfSpan + openAmount * maxSlide;

    const L = strictLayout({
        S,
        rHex,
        hexFlatH,
        rCollar: rHex * 0.93,
        rRidge: rHex * 0.87,
        rValley: rHex * 0.72,
        rRosette: rHex * 0.36,
        rButton: 0.0135 * S,
        endThick: 0.038 * S,
        collarThick: 0.018 * S,
        closedHalfSpan,
        maxSlide,
        curHalfSpan,
        footH,
        plinthH,
        yokeLift,
        plinthW: (closedHalfSpan * 2 + 0.14 * S) * 1.15,
        plinthD: rHex * 1.65,
        yokeX: closedHalfSpan * 0.78,
        centerY: hasDisplayStand ? (footH + plinthH + yokeLift + hexFlatH) : (hexFlatH + 0.008 * S)
    });

    const matWood = makeMat('mat_conc_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.56, metalness: 0.04, hdrClearcoat: 0.45
    });
    const matBellows = makeMat('mat_conc_bellows', 'primary_surface', {
        color: pal.bellows, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matHardware = makeMat('mat_conc_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTape = makeMat('mat_conc_tape', 'secondary_trim', {
        color: pal.tape, roughness: 0.32, metalness: 0.48, hdrMetalness: 0.82
    });
    const matPearl = makeMat('mat_conc_pearl', 'secondary_trim', {
        color: pal.pearl, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.78
    });
    const matStrap = makeMat('mat_conc_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matVelvet = makeMat('mat_conc_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_conc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matRosette = makeCanvasDecal('mat_conc_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
        ctx2d.fillStyle = '#1B1411';
        ctx2d.fillRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.45, '#3D2618');
        grad.addColorStop(1, '#1A120E');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.94, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.lineWidth = 8;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.86, cy + Math.sin(a) * rMax * 0.86);
            ctx2d.stroke();

            const px = cx + Math.cos(a + Math.PI / 6) * rMax * 0.52;
            const py = cy + Math.sin(a + Math.PI / 6) * rMax * 0.52;
            ctx2d.beginPath();
            ctx2d.arc(px, py, rMax * 0.20, 0, Math.PI * 2);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = pal.hardware;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#1B1411';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.11, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_conc_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2118';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HEXAGONAL CONCERTINA', w * 0.5, h * 0.38, w - 56);
        ctx2d.font = '600 22px Georgia, serif';
        ctx2d.fillStyle = '#EAD8B1';
        ctx2d.fillText('ENGLISH SYSTEM · EST. 1844', w * 0.5, h * 0.70, w - 64);
    }, {
        width: 512, height: 160, roughness: 0.30, metalness: 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rosewood_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_conc_wood) matByName.mat_conc_wood.color.set(p.wood);
        if (matByName.mat_conc_bellows) matByName.mat_conc_bellows.color.set(p.bellows);
        if (matByName.mat_conc_hardware) matByName.mat_conc_hardware.color.set(p.hardware);
        if (matByName.mat_conc_tape) matByName.mat_conc_tape.color.set(p.tape);
        if (matByName.mat_conc_pearl) matByName.mat_conc_pearl.color.set(p.pearl);
        if (matByName.mat_conc_strap) matByName.mat_conc_strap.color.set(p.strap);
        if (matByName.mat_conc_velvet) matByName.mat_conc_velvet.color.set(p.velvet);
        if (matByName.mat_conc_glow) {
            matByName.mat_conc_glow.color.set(g);
            setDayEmissive(matByName.mat_conc_glow, g, 0.12);
            setNightEmissive(matByName.mat_conc_glow, g, 1.35);
        }
        if (matByName.mat_conc_rosette_decal) {
            setDayEmissive(matByName.mat_conc_rosette_decal, g, 0.10);
            setNightEmissive(matByName.mat_conc_rosette_decal, g, 1.15);
        }
        if (matByName.mat_conc_plaque_decal) {
            setDayEmissive(matByName.mat_conc_plaque_decal, g, 0.05);
            setNightEmissive(matByName.mat_conc_plaque_decal, g, 0.55);
        }
    });

    const hexPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const hexChamferProfile = (radius, chamferFrac = 0.12) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const a0 = (i * Math.PI) / 3;
            const aPrev = ((i + 5) % 6) * (Math.PI / 3);
            const aNext = ((i + 1) % 6) * (Math.PI / 3);
            const vx = Math.cos(a0) * radius, vy = Math.sin(a0) * radius;
            const px = Math.cos(aPrev) * radius, py = Math.sin(aPrev) * radius;
            const nx = Math.cos(aNext) * radius, ny = Math.sin(aNext) * radius;
            pts.push([vx + (px - vx) * chamferFrac, vy + (py - vy) * chamferFrac]);
            pts.push([vx + (nx - vx) * chamferFrac, vy + (ny - vy) * chamferFrac]);
        }
        return pts;
    };

    // --- 1. Central Hexagonal Pleated Bellows (Primary Massing) ---
    const bellowsTotalW = L.curHalfSpan * 2;
    const pleatW = bellowsTotalW / bellowsFolds;
    const profValley = hexChamferProfile(L.rValley, 0.10);
    const profRidge = hexChamferProfile(L.rRidge, 0.10);
    const tapeGeo = makeBeveledExtrude(hexPts(L.rRidge + 0.0025 * S), Math.min(0.009 * S, pleatW * 0.24), 0.002 * S, {
        axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    });

    for (let i = 0; i < bellowsFolds; i++) {
        const x0 = -L.curHalfSpan + i * pleatW - 0.002 * S;
        const x1 = -L.curHalfSpan + (i + 1) * pleatW + 0.002 * S;
        const xMid = (x0 + x1) * 0.5;
        const pleatGeo = makeLoftSurface(
            [[x0, L.centerY, 0], [xMid, L.centerY, 0], [x1, L.centerY, 0]],
            [
                { t: 0.0, profile: profValley, scale: 1.0 },
                { t: 0.5, profile: profRidge, scale: 1.0 },
                { t: 1.0, profile: profValley, scale: 1.0 }
            ],
            { tubularSeg: 2, radialSeg: 12, normalHint: [0, 0, 1], smoothStep: false }
        );
        const pleatMesh = makeMesh(`bellows_pleat_${i + 1}`, pleatGeo, matBellows);
        if (i === 0) markNamedPart(pleatMesh);
        animGroup.add(pleatMesh);

        const tapeMesh = makeMesh(`bellows_tape_${i + 1}`, tapeGeo, matTape);
        tapeMesh.position.set(xMid, L.centerY, 0);
        animGroup.add(tapeMesh);
    }
    tapeGeo.dispose();

    // --- 2. Articulated Hexagonal Endplates (Prismatic Bellows Expansion) ---
    const endplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(L.rHex), L.endThick, 0.008 * S, {
        axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const collarGeo = makeBeveledExtrude(hexPts(L.rCollar), L.collarThick, 0.004 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    });
    const brassRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(L.rHex * 0.82), 0.008 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const rosetteCapGeo = makeLatheProfile([
        [0, 0], [L.rRosette * 1.06, 0], [L.rRosette * 1.06, 0.008 * S],
        [L.rRosette * 0.96, 0.014 * S], [0, 0.014 * S]
    ], 18);
    const buttonCapGeo = makeLatheProfile([
        [0, 0], [L.rButton * 1.18, 0], [L.rButton * 1.18, 0.005 * S],
        [L.rButton * 0.92, 0.006 * S], [L.rButton * 0.92, 0.015 * S],
        [L.rButton * 0.70, 0.019 * S], [0, 0.020 * S]
    ], 10);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.endThick + 0.010 * S, 0.022 * S, 0.022 * S, 0.006 * S, 2, 2.5));
    const postGeo = makeLatheProfile([
        [0, 0], [0.013 * S, 0], [0.013 * S, 0.010 * S],
        [0.008 * S, 0.014 * S], [0.008 * S, 0.032 * S],
        [0.014 * S, 0.035 * S], [0.014 * S, 0.041 * S], [0, 0.041 * S]
    ], 10);

    const buildEndplateSide = (sgn) => {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivot = markNamedPart(mountPivotAtLocal(`bellows_${tag}_pivot`, animGroup, [sgn * L.closedHalfSpan, L.centerY, 0], {
            role: 'bellows_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            limitsMeters: { x: sgn > 0 ? [0, L.maxSlide] : [-L.maxSlide, 0] },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `bellows_${tag}_offset`, { pos: [sgn * openAmount * L.maxSlide, 0, 0] });

        const collar = makeMesh(`endplate_collar_${tag}`, collarGeo, matWood);
        collar.position.set(sgn * (L.collarThick * 0.28), 0, 0);
        const plate = markNamedPart(makeMesh(`endplate_hex_${tag}`, endplateGeo, matWood));
        plate.position.set(sgn * (L.collarThick * 0.5 + L.endThick * 0.5 - 0.004 * S), 0, 0);
        const outerFaceX = sgn * (L.collarThick * 0.5 + L.endThick - 0.004 * S);

        const rim = makeMesh(`endplate_brass_rim_${tag}`, brassRimGeo, matHardware);
        rim.position.set(outerFaceX + sgn * 0.002 * S, 0, 0);

        const rosetteCap = markNamedPart(makeMesh(`rosette_bezel_${tag}`, rosetteCapGeo, matHardware));
        rosetteCap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        rosetteCap.position.set(outerFaceX + sgn * 0.004 * S, 0, 0);
        off.add(collar, plate, rim, rosetteCap);

        mountSurfaceDecal(`rosette_fretwork_${tag}`, rosetteCap, matRosette, [L.rRosette * 1.78, L.rRosette * 1.78], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: off
        });

        for (let c = 0; c < 6; c++) {
            const a = (c * Math.PI) / 3;
            const cap = makeMesh(`endplate_corner_${tag}_${c + 1}`, cornerCapGeo, matHardware);
            cap.position.set(plate.position.x, Math.sin(a) * (L.rHex - 0.008 * S), Math.cos(a) * (L.rHex - 0.008 * S));
            cap.rotation.x = a;
            off.add(cap);
        }

        // Ergonomic curved rows of mother-of-pearl buttons (12 per side)
        const btnAngles = [-145, -118, -90, -62, -35, 35, 62, 90, 118, 145];
        for (let b = 0; b < btnAngles.length; b++) {
            const rad = (btnAngles[b] * Math.PI) / 180;
            const rRing = (b % 2 === 0 ? 0.56 : 0.72) * L.rHex;
            const btn = makeMesh(`pearl_button_${tag}_${b + 1}`, buttonCapGeo, matPearl);
            btn.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            btn.position.set(outerFaceX + sgn * 0.002 * S, Math.sin(rad) * rRing, Math.cos(rad) * rRing);
            off.add(btn);
        }
        for (const zSign of [-1, 1]) {
            const btnCenter = makeMesh(`pearl_button_${tag}_mid_${zSign > 0 ? 'f' : 'b'}`, buttonCapGeo, matPearl);
            btnCenter.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            btnCenter.position.set(outerFaceX + sgn * 0.002 * S, 0, zSign * L.rHex * 0.62);
            off.add(btnCenter);
        }

        // Leather Hand Strap & Brass Anchor Posts
        const postYTop = L.hexFlatH * 0.72;
        const postYBot = -L.hexFlatH * 0.72;
        const postZ = -0.018 * S;
        const postTop = makeMesh(`strap_post_top_${tag}`, postGeo, matHardware);
        postTop.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        postTop.position.set(outerFaceX - sgn * 0.006 * S, postYTop, postZ);
        const postBot = makeMesh(`strap_post_bot_${tag}`, postGeo, matHardware);
        postBot.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        postBot.position.set(outerFaceX - sgn * 0.006 * S, postYBot, postZ);
        off.add(postTop, postBot);

        const strapPts = [
            [outerFaceX + sgn * 0.018 * S, postYBot, postZ],
            [outerFaceX + sgn * 0.044 * S, postYBot * 0.45, postZ - 0.006 * S],
            [outerFaceX + sgn * 0.056 * S, 0, postZ - 0.010 * S],
            [outerFaceX + sgn * 0.044 * S, postYTop * 0.45, postZ - 0.006 * S],
            [outerFaceX + sgn * 0.018 * S, postYTop, postZ]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 16, 8, {
            profile: 'strap', aspect: 0.32, widthHint: [0, 0, 1]
        });
        const strapMesh = markNamedPart(makeMesh(`hand_strap_${tag}`, strapGeo, matStrap));
        off.add(strapMesh);

        // Hero Asymmetry: Air-Release Valve + Thumb Ring on +X; Buckle Clasp on -X
        if (sgn > 0) {
            const valveStem = makeMesh('air_valve_lever', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.016 * S, 0.004 * S, 2, 2.5)), matHardware);
            valveStem.position.set(outerFaceX + 0.014 * S, L.hexFlatH * 0.52, L.rHex * 0.48);
            valveStem.rotation.x = -0.35;
            const thumbRing = makeMesh('thumb_ring_l', new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 8, 16), matHardware);
            thumbRing.rotation.y = Math.PI * 0.5;
            thumbRing.position.set(outerFaceX + 0.028 * S, L.hexFlatH * 0.34, L.rHex * 0.62);
            off.add(valveStem, thumbRing);
        } else {
            const buckle = makeMesh('strap_buckle_r', bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.036 * S, 0.004 * S, 2, 2.5)), matHardware);
            buckle.position.set(outerFaceX - 0.053 * S, 0.032 * S, postZ - 0.009 * S);
            const clasp = makeMesh('storage_clasp_r', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.032 * S, 0.003 * S, 2, 2.5)), matHardware);
            clasp.position.set(plate.position.x + 0.010 * S, L.hexFlatH + 0.003 * S, 0);
            off.add(buckle, clasp);
        }

        if (!hasDisplayStand) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`table_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.024 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.5), matHardware);
                pad.position.set(plate.position.x, -L.hexFlatH - 0.003 * S, sz * L.rHex * 0.34);
                off.add(pad);
            }
        }
    };

    buildEndplateSide(1);
    buildEndplateSide(-1);
    endplateGeo.dispose(); collarGeo.dispose(); brassRimGeo.dispose();
    rosetteCapGeo.dispose(); buttonCapGeo.dispose(); cornerCapGeo.dispose(); postGeo.dispose();

    // --- 3. Sculpted Rosewood & Velvet Display Cradle (Structure Knob) ---
    if (hasDisplayStand) {
        const plinthY = L.footH + L.plinthH * 0.5;
        const plinth = markNamedPart(makeMesh('stand_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, roleProfile.smoothness)), matWood));
        plinth.position.set(0, plinthY, 0);
        animGroup.add(plinth);

        const standFootGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.028 * S, L.footH * 0.45],
            [0.020 * S, L.footH], [0, L.footH]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, standFootGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        standFootGeo.dispose();

        // Sculpted U-cradle yokes cradling the hexagonal bellows/endplates
        const yokeTopY = L.footH + L.plinthH + L.yokeLift;
        const yokeHalfZ = L.rHex * 0.68;
        const yokePts = [
            [-yokeHalfZ, 0],
            [yokeHalfZ, 0],
            [yokeHalfZ * 0.92, L.yokeLift + 0.042 * S],
            [L.rHex * 0.48, L.yokeLift + 0.042 * S],
            [L.rHex * 0.36, L.yokeLift + 0.008 * S],
            [-L.rHex * 0.36, L.yokeLift + 0.008 * S],
            [-L.rHex * 0.48, L.yokeLift + 0.042 * S],
            [-yokeHalfZ * 0.92, L.yokeLift + 0.042 * S]
        ];
        const yokeGeo = makeBeveledExtrude(yokePts, 0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
        const cushionGeo = makeRoundedBox(0.032 * S, 0.014 * S, L.rHex * 0.74, 0.005 * S, 2, 2.3);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const yoke = markNamedPart(makeMesh(`stand_cradle_yoke_${tag}`, yokeGeo, matWood));
            yoke.position.set(sx * L.yokeX, L.footH + L.plinthH - 0.006 * S, 0);
            const cushion = makeMesh(`stand_velvet_pad_${tag}`, cushionGeo, matVelvet);
            cushion.position.set(sx * L.yokeX, yokeTopY + 0.004 * S, 0);
            animGroup.add(yoke, cushion);
        }
        yokeGeo.dispose(); cushionGeo.dispose();

        // Front Engraved Brass Maker's Plaque + Night Jewel
        const plaqueFrame = markNamedPart(makeMesh('stand_maker_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.038 * S, 0.016 * S, 0.004 * S, 2, 2.5)), matHardware));
        mountOnBounds(plaqueFrame, plinth, '+z', 0.006 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('stand_maker_plaque_face', plaqueFrame, matPlaque, [0.16 * S, 0.030 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const jewel = makeMesh('stand_status_jewel', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
        jewel.position.set(0, L.footH + L.plinthH + 0.003 * S, L.plinthD * 0.42);
        animGroup.add(jewel);

        // Rear Service Trim Recess (Back 3/4 Polish)
        const rearTrim = makeMesh('stand_rear_trim', makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.68, 0.014 * S, 0.008 * S, 0.007 * S, 0.003 * S), matHardware);
        rearTrim.rotation.y = Math.PI;
        rearTrim.position.set(0, plinthY, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(rearTrim);
    }

    // --- 4. Sockets & Analytical Colliders ---
    addSocket('top_stack', animGroup, [0, L.centerY + L.hexFlatH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [0, hasDisplayStand ? (L.footH + L.plinthH) : 0.01 * S, L.plinthD * 0.28], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_concertina_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}