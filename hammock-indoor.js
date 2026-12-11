// Asset: hammock_indoor | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Sculpted twin-cheek bentwood arc stand + catenary hammock sling on zeroed swing_pivot + pillows, throw & fairy lights.

export const meta = {
    id: 'hammock_indoor',
    name: 'Indoor Lounge Hammock',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'swinging_hammock', 'indoor_relaxation'],
    sceneTags: ['hammock', 'indoor', 'furniture', 'lounge', 'boho', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_boho', options: ['warm_boho', 'nordic_oat', 'coastal_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spanLength: { type: 'number', group: 'proportion', default: 2.35, min: 2.05, max: 2.65, step: 0.15 },
        hasSpreaderBars: { type: 'boolean', group: 'structure', default: true },
        hasFairyLights: { type: 'boolean', group: 'structure', default: true },
        swayAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Boho Lounge',
            values: { colorway: 'warm_boho', accentColor: '', spanLength: 2.35, hasSpreaderBars: true, hasFairyLights: true, swayAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Cocoon Nook',
            values: { colorway: 'nordic_oat', accentColor: '', spanLength: 2.05, hasSpreaderBars: false, hasFairyLights: false, swayAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Coastal Grand Sway',
            values: { colorway: 'coastal_sage', accentColor: '', spanLength: 2.65, hasSpreaderBars: true, hasFairyLights: true, swayAmount: 0.5, nightMode: false }
        },
        night_or_state: {
            label: 'Evening Fairy Glow',
            values: { colorway: 'warm_boho', accentColor: '#FF9E2C', spanLength: 2.35, hasSpreaderBars: false, hasFairyLights: true, swayAmount: -0.25, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Resort Bar',
            values: { colorway: 'nordic_oat', accentColor: '#00E5FF', spanLength: 2.50, hasSpreaderBars: true, hasFairyLights: false, swayAmount: 0.25, nightMode: false }
        }
    },
    relatedAssets: ['rattan_lounge_chair', 'woven_floor_pouf', 'macrame_plant_hanger', 'nordic_side_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_boho', 'nordic_oat', 'coastal_sage'], 'warm_boho');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spanLength = clamp(options.spanLength, 2.05, 2.65, 2.35);
    const hasSpreaderBars = options.hasSpreaderBars !== undefined ? Boolean(options.hasSpreaderBars) : true;
    const hasFairyLights = options.hasFairyLights !== undefined ? Boolean(options.hasFairyLights) : true;
    const swayAmount = clamp(options.swayAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, spanLength, hasSpreaderBars, hasFairyLights, swayAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_boho: {
            wood: '#8F5D36', woodDark: '#6A4122', fabric: '#F4E8D4', trim: '#C96846',
            pillow: '#D9865B', throwCloth: '#B8503E', rope: '#E2D2B5', brass: '#D4A24C',
            rubber: '#343942', ceramic: '#E8DFCF', glow: '#FF9E2C'
        },
        nordic_oat: {
            wood: '#C8A575', woodDark: '#9A784C', fabric: '#EFECE6', trim: '#5B6E7D',
            pillow: '#7C93A6', throwCloth: '#485A69', rope: '#DDD6C9', brass: '#C4B393',
            rubber: '#3C424B', ceramic: '#D4DCE3', glow: '#FFF0A8'
        },
        coastal_sage: {
            wood: '#A67B52', woodDark: '#755333', fabric: '#E8EFEA', trim: '#4E7C68',
            pillow: '#6C9B85', throwCloth: '#3B6354', rope: '#DFD7C4', brass: '#CFA052',
            rubber: '#363E3C', ceramic: '#DCE8E2', glow: '#FFD470'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_boho;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = spanLength * 0.5;
    const tipY = 1.18;
    const hookY = tipY - 0.045;
    const seatY = 0.46;

    const L = strictLayout({
        spanLength,
        halfSpan,
        tipX: halfSpan,
        tipY,
        hookX: halfSpan - 0.055,
        hookY,
        seatY,
        seatLocalY: seatY - hookY,
        endLocalY: -0.22,
        slingHalfLen: (halfSpan - 0.055) * 0.72,
        arcBaseY: 0.11,
        footX: halfSpan * 0.46,
        footHalfD: 0.45,
        footH: 0.070,
        spineH: 0.078,
        spineD: 0.13,
        trayTopY: 0.185,
        rArc: 0.028,
        rDowel: 0.014,
        rHook: 0.024,
        rRope: 0.0075,
        rBulb: 0.019,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_hammock_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_hammock_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matFabric = makeMat('mat_hammock_fabric', 'cloth_accent', { color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_hammock_trim', 'cloth_accent', { color: pal.trim, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matPillow = makeMat('mat_hammock_pillow', 'primary_surface', { color: pal.pillow, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold' });
    const matThrow = makeMat('mat_hammock_throw', 'cloth_accent', { color: pal.throwCloth, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
    const matRope = makeMat('mat_hammock_rope', 'secondary_trim', { color: pal.rope, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
    const matBrass = makeMat('mat_hammock_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_hammock_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matCeramic = makeMat('mat_hammock_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
    const matGlow = makeMat('mat_hammock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matBadge = makeCanvasDecal('mat_hammock_badge', (ctx, w, h) => {
        ctx.fillStyle = '#5A3A22';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F4E8D4';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOUNGE STUDIO', w * 0.5, h * 0.5, w - 40);
    }, { width: 256, height: 96, roughness: 0.72, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_boho;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hammock_wood) matByName.mat_hammock_wood.color.set(p.wood);
        if (matByName.mat_hammock_wood_dark) matByName.mat_hammock_wood_dark.color.set(p.woodDark);
        if (matByName.mat_hammock_fabric) matByName.mat_hammock_fabric.color.set(p.fabric);
        if (matByName.mat_hammock_trim) matByName.mat_hammock_trim.color.set(p.trim);
        if (matByName.mat_hammock_pillow) matByName.mat_hammock_pillow.color.set(p.pillow);
        if (matByName.mat_hammock_throw) matByName.mat_hammock_throw.color.set(p.throwCloth);
        if (matByName.mat_hammock_rope) matByName.mat_hammock_rope.color.set(p.rope);
        if (matByName.mat_hammock_brass) matByName.mat_hammock_brass.color.set(p.brass);
        if (matByName.mat_hammock_ceramic) matByName.mat_hammock_ceramic.color.set(p.ceramic);
        if (matByName.mat_hammock_glow) {
            matByName.mat_hammock_glow.color.set(g);
            setDayEmissive(matByName.mat_hammock_glow, g, 0.18);
            setNightEmissive(matByName.mat_hammock_glow, g, 1.65);
        }
    });

    const evalArcY = (u) => L.arcBaseY + (L.tipY - L.arcBaseY) * Math.pow(Math.abs(u), 2.15);
    const evalArcHalfZ = (u) => 0.072 - 0.042 * Math.pow(Math.abs(u), 1.35);

    const evalSlingY = (s) => L.seatLocalY + (L.endLocalY - L.seatLocalY) * (s * s * 0.82 + Math.pow(Math.abs(s), 4) * 0.18);
    const evalSlingHalfW = (s) => hasSpreaderBars ? (0.43 - 0.06 * s * s) : (0.46 * (1 - 0.72 * s * s));
    const evalSlingCupH = (s) => (hasSpreaderBars ? 0.11 : 0.17) * (1 - 0.62 * s * s);

    const makeSlingCrossSection = (halfW, cupH, thick) => {
        const pts = [];
        const steps = 7;
        for (let i = 0; i <= steps; i++) {
            const v = -1 + (2 * i) / steps;
            const py = v * halfW;
            const px = cupH * (v * v) + thick * 0.5;
            pts.push([px, py]);
        }
        for (let i = steps; i >= 0; i--) {
            const v = -1 + (2 * i) / steps;
            const py = v * halfW;
            const px = cupH * (v * v) - thick * 0.5;
            pts.push([px, py]);
        }
        return pts;
    };

    // 1. Static Bentwood Stand: Cross-Feet, Rubber Pads, Brass Caps, Center Spine
    const standGroup = markNamedPart(K.makeGroup('hammock_stand_frame'));
    animGroup.add(standGroup);

    const padGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.038, 0.012], [0.032, 0.022], [0, 0.022]], 10);
    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const fx = sx * L.footX;
        const footBeam = markNamedPart(makeMesh(
            `stand_foot_${xTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.footH, L.footHalfD * 2, 0.016, 2, L.smooth)),
            matWood
        ));
        footBeam.position.set(fx, 0.016 + L.footH * 0.5, 0);
        standGroup.add(footBeam);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`stand_pad_${xTag}_${zTag}`, padGeo, matRubber);
            pad.position.set(fx, 0, sz * (L.footHalfD - 0.055));
            const cap = makeMesh(
                `stand_foot_cap_${xTag}_${zTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.094, L.footH + 0.008, 0.058, 0.012, 2, 2.5)),
                matBrass
            );
            cap.position.set(fx, 0.016 + L.footH * 0.5, sz * (L.footHalfD - 0.022));
            standGroup.add(pad, cap);
        }

        const saddle = makeMesh(
            `stand_saddle_${xTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.055, L.spineD + 0.032, 0.010, 2, 2.5)),
            matBrass
        );
        saddle.position.set(fx, 0.092, 0);
        standGroup.add(saddle);

        const braceU = sx * 0.52;
        const braceY = evalArcY(braceU);
        const braceZ = evalArcHalfZ(braceU);
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `stand_brace_${xTag}_${sz > 0 ? 'f' : 'b'}`,
                [fx, 0.068, sz * 0.24],
                [braceU * L.tipX, braceY, sz * braceZ],
                [0.019, 0.016],
                matWoodDark,
                { parent: standGroup, embed: 0.018 }
            );
        }
    }
    padGeo.dispose();

    const spineMesh = markNamedPart(makeMesh(
        'stand_center_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.footX * 2 + 0.14, L.spineH, L.spineD, 0.016, 2, L.smooth)),
        matWoodDark
    ));
    spineMesh.position.set(0, 0.062 + L.spineH * 0.5, 0);
    standGroup.add(spineMesh);

    mountSurfaceDecal('hammock_maker_badge', spineMesh, matBadge, [0.16, 0.048], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Twin-Cheek Sweeping Laminated Bentwood Arcs + Brass Spacer Dowels & Tip Yokes
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'front' : 'back';
        const arcPts = [];
        const samples = 18;
        for (let i = 0; i <= samples; i++) {
            const u = -1 + (2 * i) / samples;
            arcPts.push([u * L.tipX, evalArcY(u), sz * evalArcHalfZ(u)]);
        }
        const arcGeo = makeTaperedTube(arcPts, L.rArc, 24, 10, {
            profile: 'rect', aspect: 1.85, squareness: 0.72, normalHint: [0, 1, 0], capEnds: true
        });
        const arcMesh = markNamedPart(makeMesh(`stand_arc_${zTag}`, arcGeo, matWood));
        standGroup.add(arcMesh);
    }

    for (const u of [-0.74, 0, 0.74]) {
        const dx = u * L.tipX;
        const dy = evalArcY(u);
        const hz = evalArcHalfZ(u);
        makeStrutBetween(
            `stand_arc_dowel_${u < 0 ? 'r' : (u > 0 ? 'l' : 'c')}`,
            [dx, dy, -hz - 0.012],
            [dx, dy, hz + 0.012],
            L.rDowel,
            matBrass,
            { parent: standGroup, embed: 0.01 }
        );
    }

    const hookRingGeo = new THREE.TorusGeometry(L.rHook, 0.007, 8, 16);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const yoke = markNamedPart(makeMesh(
            `stand_tip_yoke_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.082, 0.115, 0.016, 2, 2.5)),
            matBrass
        ));
        yoke.position.set(sx * (L.tipX - 0.02), L.tipY - 0.005, 0);
        yoke.rotation.z = sx * -0.42;
        standGroup.add(yoke);

        const eyeMount = makeMesh(`stand_eye_ring_${tag}`, hookRingGeo, matBrass);
        eyeMount.position.set(sx * L.hookX, L.hookY + 0.012, 0);
        eyeMount.rotation.y = Math.PI * 0.5;
        standGroup.add(eyeMount);
    }
    hookRingGeo.dispose();

    // 3. Under-Stand Woven Book Tray + Cozy Diorama Props (Book & Mug)
    const trayMesh = markNamedPart(makeMesh(
        'stand_under_tray',
        makeRecessedPanel(0.56, 0.044, 0.36, 0.026, 0.026, 0.008, { upAxis: '+y' }),
        matWood
    ));
    trayMesh.position.set(0, 0.135 + 0.022, 0);
    standGroup.add(trayMesh);

    const bookMesh = makeMesh('lounge_hardcover_book', makeRoundedBox(0.18, 0.028, 0.24, 0.006, 2, 2.5), matThrow);
    bookMesh.position.set(-0.10, 0.162 + 0.014, 0.01);
    bookMesh.rotation.y = 0.08 + (rand() - 0.5) * 0.05;
    standGroup.add(bookMesh);

    const mugGeo = makeLatheProfile([
        [0, 0], [0.036, 0], [0.042, 0.018], [0.040, 0.082],
        [0.034, 0.082], [0.032, 0.014], [0, 0.014]
    ], 12);
    const mugMesh = makeMesh('lounge_ceramic_mug', mugGeo, matCeramic);
    mugMesh.position.set(0.13, 0.158, -0.03);
    const mugHandle = makeMesh('lounge_mug_handle', new THREE.TorusGeometry(0.022, 0.006, 6, 12, Math.PI), matCeramic);
    mugHandle.position.set(0.168, 0.198, -0.03);
    mugHandle.rotation.z = -Math.PI * 0.5;
    standGroup.add(mugMesh, mugHandle);
    mugGeo.dispose();

    // 4. Optional Fairy-Light Garland Draped Along the Arc Stand
    if (hasFairyLights) {
        const wirePts = [];
        const bulbCount = 9;
        for (let i = 0; i <= 24; i++) {
            const u = -0.88 + (1.76 * i) / 24;
            const droop = 0.028 * Math.abs(Math.sin(i * Math.PI / 3));
            wirePts.push([u * L.tipX, evalArcY(u) - 0.032 - droop, evalArcHalfZ(u) + 0.022]);
        }
        const wireGeo = makeTaperedTube(wirePts, 0.004, 28, 6, { capEnds: true });
        const wireMesh = markNamedPart(makeMesh('fairy_light_wire', wireGeo, matBrass, false));
        standGroup.add(wireMesh);

        const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
        const capGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.011, 0.014], [0, 0.014]], 8);
        for (let i = 0; i < bulbCount; i++) {
            const u = -0.84 + (1.68 * i) / (bulbCount - 1);
            const bx = u * L.tipX;
            const by = evalArcY(u) - 0.068;
            const bz = evalArcHalfZ(u) + 0.022;
            const bCap = makeMesh(`fairy_cap_${i}`, capGeo, matBrass, false);
            bCap.position.set(bx, by + L.rBulb * 0.85, bz);
            const bulb = makeMesh(`fairy_bulb_${i}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, by, bz);
            standGroup.add(bCap, bulb);
        }
        bulbGeo.dispose();
        capGeo.dispose();
    }

    // 5. Articulated Swinging Hammock Rig (Zeroed Pivot + Offset Sink)
    const swingPivot = markNamedPart(mountPivotAtLocal('hammock_swing_pivot', animGroup, [0, L.hookY, 0], {
        role: 'swing_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-20, 20] },
        idleMotion: { swayAmpDeg: 4.5, swayHz: 0.42 }
    }));
    const swayRad = swayAmount * (16 * Math.PI / 180);
    const swingOff = makeOffsetGroup(swingPivot, 'hammock_swing_offset', { rot: [swayRad, 0, 0] });

    // Sculpted Catenary Fabric Sling
    const slingPath = [];
    const slingStations = [];
    const slingSamples = 14;
    for (let i = 0; i <= slingSamples; i++) {
        const t = i / slingSamples;
        const s = -1 + 2 * t;
        slingPath.push([s * L.slingHalfLen, evalSlingY(s), 0]);
        slingStations.push({
            t,
            profile: makeSlingCrossSection(evalSlingHalfW(s), evalSlingCupH(s), 0.026),
            scaleX: 1,
            scaleY: 1
        });
    }
    const slingGeo = makeLoftSurface(slingPath, slingStations, {
        tubularSeg: 24, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const slingMesh = markNamedPart(makeMesh('hammock_fabric_sling', slingGeo, matFabric));
    swingOff.add(slingMesh);

    // Contrasting Edge Piping along Front (+Z) and Back (-Z) Hems
    for (const sz of [-1, 1]) {
        const edgePts = [];
        for (let i = 0; i <= 14; i++) {
            const s = -1 + (2 * i) / 14;
            edgePts.push([s * L.slingHalfLen, evalSlingY(s) + evalSlingCupH(s), sz * evalSlingHalfW(s)]);
        }
        const pipeGeo = makeTaperedTube(edgePts, 0.011, 20, 6, { capEnds: true });
        const pipeMesh = makeMesh(`hammock_edge_piping_${sz > 0 ? 'f' : 'b'}`, pipeGeo, matTrim);
        swingOff.add(pipeMesh);
    }

    // Spreader Bars + Clew Ropes + Boho Fringe Tassels (or Gathered Cocoon Clews)
    if (hasSpreaderBars) {
        const barHalfW = evalSlingHalfW(1) + 0.03;
        const barGeo = makeLatheProfile([
            [0, -barHalfW], [0.016, -barHalfW], [0.022, -barHalfW * 0.6],
            [0.024, 0], [0.022, barHalfW * 0.6], [0.016, barHalfW], [0, barHalfW]
        ], 10);
        const ferGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.019, 0.035], [0, 0.035]], 8);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * L.slingHalfLen;
            const bar = markNamedPart(makeMesh(`hammock_spreader_${tag}`, barGeo, matWoodDark));
            bar.position.set(bx, L.endLocalY + 0.01, 0);
            bar.rotation.x = Math.PI * 0.5;
            swingOff.add(bar);

            for (const sz of [-1, 1]) {
                const fer = makeMesh(`spreader_ferrule_${tag}_${sz > 0 ? 'f' : 'b'}`, ferGeo, matBrass);
                fer.position.set(bx, L.endLocalY + 0.01, sz * (barHalfW - 0.02));
                fer.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                swingOff.add(fer);
            }

            const ropeCount = 7;
            for (let r = 0; r < ropeCount; r++) {
                const fz = -barHalfW * 0.84 + (barHalfW * 1.68 * r) / (ropeCount - 1);
                makeStrutBetween(
                    `hammock_rope_${tag}_${r}`,
                    [sx * L.hookX, 0, 0],
                    [bx, L.endLocalY + 0.01, fz],
                    L.rRope,
                    matRope,
                    { parent: swingOff, embed: 0.012, radialSeg: 6 }
                );
            }
        }
        barGeo.dispose();
        ferGeo.dispose();

        const tasselGeo = makeLatheProfile([
            [0, -0.095], [0.018, -0.075], [0.013, -0.025], [0.008, 0], [0, 0]
        ], 8);
        const tasselCount = 9;
        for (const sz of [-1, 1]) {
            for (let i = 0; i < tasselCount; i++) {
                const s = -0.78 + (1.56 * i) / (tasselCount - 1);
                const tx = s * L.slingHalfLen;
                const ty = evalSlingY(s) + evalSlingCupH(s) - 0.006;
                const tz = sz * (evalSlingHalfW(s) + 0.004);
                const tassel = makeMesh(`hammock_tassel_${sz > 0 ? 'f' : 'b'}_${i}`, tasselGeo, matRope, false);
                tassel.position.set(tx, ty, tz);
                swingOff.add(tassel);
            }
        }
        tasselGeo.dispose();
    } else {
        const cuffGeo = makeLatheProfile([
            [0, -0.055], [0.036, -0.055], [0.044, 0], [0.032, 0.055], [0, 0.055]
        ], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * L.slingHalfLen;
            const cuff = markNamedPart(makeMesh(`hammock_clew_cuff_${tag}`, cuffGeo, matRope));
            cuff.position.set(bx, L.endLocalY, 0);
            cuff.rotation.z = sx * -1.05;
            swingOff.add(cuff);

            for (let r = -2; r <= 2; r++) {
                const fz = r * 0.028;
                makeStrutBetween(
                    `hammock_clew_rope_${tag}_${r + 2}`,
                    [sx * L.hookX, 0, 0],
                    [bx, L.endLocalY, fz],
                    L.rRope * 1.15,
                    matRope,
                    { parent: swingOff, embed: 0.015, radialSeg: 6 }
                );
            }
        }
        cuffGeo.dispose();
    }

    // 6. Plump Head Pillow, Asymmetric Lumbar Cushion & Draped Knit Throw Blanket
    const headS = 0.50;
    const headSlope = Math.atan2(evalSlingY(headS + 0.05) - evalSlingY(headS - 0.05), 0.10 * L.slingHalfLen);
    const headPillow = markNamedPart(makeMesh(
        'hammock_head_pillow',
        makeRoundedBox(0.30, 0.115, 0.42, 0.052, 3, 2.2),
        matPillow
    ));
    headPillow.position.set(headS * L.slingHalfLen, evalSlingY(headS) + 0.068, 0);
    headPillow.rotation.z = headSlope;
    swingOff.add(headPillow);

    const lumbarS = 0.18;
    const lumbarSlope = Math.atan2(evalSlingY(lumbarS + 0.05) - evalSlingY(lumbarS - 0.05), 0.10 * L.slingHalfLen);
    const lumbarPillow = makeMesh(
        'hammock_lumbar_cushion',
        makeRoundedBox(0.22, 0.088, 0.23, 0.040, 2, 2.2),
        matTrim
    );
    lumbarPillow.position.set(lumbarS * L.slingHalfLen, evalSlingY(lumbarS) + 0.062, -0.09);
    lumbarPillow.rotation.set(0.18, 0.30, lumbarSlope);
    swingOff.add(lumbarPillow);

    const throwPath = [];
    const throwStations = [];
    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const s = -0.62 + 0.38 * t;
        throwPath.push([s * L.slingHalfLen, evalSlingY(s) + 0.018, 0]);
        throwStations.push({
            t,
            profile: makeSlingCrossSection(evalSlingHalfW(s) * 0.92, evalSlingCupH(s) * 0.94, 0.022),
            scaleX: 1,
            scaleY: 1
        });
    }
    const throwGeo = makeLoftSurface(throwPath, throwStations, {
        tubularSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const throwMesh = markNamedPart(makeMesh('hammock_knit_throw', throwGeo, matThrow));
    swingOff.add(throwMesh);

    // 7. Sockets & Analytical Colliders
    addSocket('seat_point', swingOff, [0, L.seatLocalY + 0.018, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('tabletop_center', animGroup, [0, L.trayTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('slot_1', swingOff, [-L.slingHalfLen * 0.38, evalSlingY(-0.38) + 0.045, 0.05], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(standGroup, { name: 'col_hammock_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(swingOff, { name: 'col_hammock_sling', type: 'box', parentNode: swingOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}