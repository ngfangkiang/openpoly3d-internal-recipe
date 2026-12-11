// Asset: bar_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Artisan swivel bar stool with turned splayed legs, brass footrest ring, optional curved backrest, and under-seat accent glow.
// Rig: hinge_mechanism (seat_swivel_pivot + lever_pivot) | Sockets: seat_point, top_stack.

export const meta = {
    id: 'bar_stool',
    name: 'Artisan Swivel Bar Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'height_lever'],
    sceneTags: ['bar_stool', 'stool', 'chair', 'seating', 'furniture', 'interior', 'cafe', 'bistro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_leather', options: ['walnut_leather', 'industrial_steel', 'bistro_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.74, min: 0.64, max: 0.82, step: 0.02 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        swivelDeg: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Bistro Stool', values: { colorway: 'walnut_leather', accentColor: '', seatHeight: 0.74, hasBackrest: true, swivelDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Counter Stool', values: { colorway: 'bistro_cream', accentColor: '', seatHeight: 0.64, hasBackrest: false, swivelDeg: 0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Industrial Stool', values: { colorway: 'industrial_steel', accentColor: '', seatHeight: 0.82, hasBackrest: true, swivelDeg: 30, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Late Night Lounge', values: { colorway: 'walnut_leather', accentColor: '#FF9E2C', seatHeight: 0.76, hasBackrest: true, swivelDeg: -15, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Backless Pub Stool', values: { colorway: 'industrial_steel', accentColor: '#00E5FF', seatHeight: 0.74, hasBackrest: false, swivelDeg: 15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bar_counter_island', 'cafe_bistro_table', 'espresso_machine_prop', 'pendant_bar_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_leather', 'industrial_steel', 'bistro_cream'], 'walnut_leather');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.64, 0.82, 0.74);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const swivelDeg = clamp(options.swivelDeg, -45, 45, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasBackrest, swivelDeg, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_leather: {
            wood: '#7A4F2B', cushion: '#5A3422', piping: '#3D2216',
            frame: '#323842', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C'
        },
        industrial_steel: {
            wood: '#4E5663', cushion: '#8C3B2B', piping: '#542219',
            frame: '#2B3038', brass: '#B8C4D0', rubber: '#1F2329', glow: '#00E5FF'
        },
        bistro_cream: {
            wood: '#C8A478', cushion: '#EDE2CE', piping: '#BFA98A',
            frame: '#4B525E', brass: '#D9AE5B', rubber: '#333840', glow: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_leather;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatTopY = seatHeight * S;
    const cushionH = 0.088 * S;
    const panH = 0.044 * S;
    const swivelY = seatTopY - cushionH - panH - 0.018 * S;
    const hubY = swivelY - 0.135 * S;
    const ringY = Math.max(0.18 * S, seatTopY * 0.34);
    const rLegBot = 0.245 * S;
    const rLegTop = 0.118 * S;
    const legStartY = 0.014 * S;
    const ringT = clamp((ringY - legStartY) / Math.max(0.10 * S, hubY - legStartY), 0.15, 0.85, 0.42);
    const rLegAtRing = rLegBot + (rLegTop - rLegBot) * ringT;

    const L = strictLayout({
        S,
        seatTopY,
        cushionH,
        panH,
        swivelY,
        hubY,
        ringY,
        legStartY,
        rLegBot,
        rLegTop,
        rLegAtRing,
        rFootRing: rLegAtRing + 0.018 * S,
        rRingTube: 0.0125 * S,
        rSeat: 0.198 * S,
        rPan: 0.186 * S,
        rSpindle: 0.024 * S,
        rHub: 0.068 * S,
        seatTopLocalY: seatTopY - swivelY,
        panCenterLocalY: 0.018 * S + panH * 0.5,
        cushionBaseLocalY: 0.018 * S + panH,
        backH: 0.245 * S,
        backW: 0.365 * S,
        backCenterLocalY: (seatTopY - swivelY) + 0.205 * S,
        backZLocal: -0.198 * S - 0.022 * S,
        smoothness: roleProfile.smoothness || 2.35,
        swivelRad: (swivelDeg * Math.PI) / 180
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_stool_leather', 'primary_surface', {
        color: pal.cushion, roughness: 0.62, metalness: 0.03,
        microKind: 'leather', normalScale: 0.45, weathering: 'subtle'
    });
    const matPiping = makeMat('mat_stool_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.68, metalness: 0.03, microKind: 'leather'
    });
    const matFrame = makeMat('mat_stool_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_stool_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2B241D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6BC6A';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7E4B5';
        ctx.font = `bold ${Math.round(w * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1928', cx, cy - h * 0.04, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('BISTRO', cx, cy + h * 0.20, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_leather;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.cushion);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_frame) matByName.mat_stool_frame.color.set(p.frame);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.08);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    const baseGroup = makeGroup('stool_base_assembly');
    animGroup.add(baseGroup);

    const legTags = [
        { tag: 'fl', ang: Math.PI * 0.25 },
        { tag: 'fr', ang: Math.PI * 0.75 },
        { tag: 'br', ang: Math.PI * 1.25 },
        { tag: 'bl', ang: Math.PI * 1.75 }
    ];
    const upVec = new THREE.Vector3(0, 1, 0);
    const legSegs = lodSeg(12, 8);
    const pBotV = new THREE.Vector3();
    const pTopV = new THREE.Vector3();
    const legDir = new THREE.Vector3();

    const sampleBot = new THREE.Vector3(L.rLegBot, L.legStartY, 0);
    const sampleTop = new THREE.Vector3(L.rLegTop, L.hubY + 0.015 * S, 0);
    const legLen = sampleBot.distanceTo(sampleTop);

    const legGeo = makeLatheProfile([
        [0, 0],
        [0.016 * S, 0],
        [0.019 * S, 0.095 * S],
        [0.025 * S, legLen * 0.58],
        [0.028 * S, legLen],
        [0, legLen]
    ], legSegs);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0185 * S, 0],
        [0.0215 * S, 0.085 * S],
        [0.0195 * S, 0.092 * S],
        [0, 0.092 * S]
    ], legSegs);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.023 * S, 0.010 * S],
        [0.019 * S, 0.020 * S],
        [0, 0.020 * S]
    ], legSegs);

    for (const { tag, ang } of legTags) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        pBotV.set(ca * L.rLegBot, L.legStartY, sa * L.rLegBot);
        pTopV.set(ca * L.rLegTop, L.hubY + 0.015 * S, sa * L.rLegTop);
        legDir.subVectors(pTopV, pBotV).normalize();

        const legMesh = markNamedPart(makeMesh(`stool_leg_${tag}`, legGeo, matWood));
        legMesh.position.copy(pBotV);
        legMesh.quaternion.setFromUnitVectors(upVec, legDir);

        const ferruleMesh = makeMesh(`stool_ferrule_${tag}`, ferruleGeo, matBrass);
        ferruleMesh.position.copy(pBotV);
        ferruleMesh.quaternion.setFromUnitVectors(upVec, legDir);

        const glideMesh = makeMesh(`stool_glide_${tag}`, glideGeo, matRubber);
        glideMesh.position.set(ca * L.rLegBot, 0, sa * L.rLegBot);

        baseGroup.add(legMesh, ferruleMesh, glideMesh);

        const rx = ca * L.rLegAtRing, rz = sa * L.rLegAtRing;
        const fx = ca * L.rFootRing, fz = sa * L.rFootRing;
        makeStrutBetween(`stool_ring_bracket_${tag}`, [rx, L.ringY, rz], [fx, L.ringY, fz], 0.013 * S, matFrame, {
            parent: baseGroup, embed: 0.012 * S, radialSeg: 8
        });
        makeStrutBetween(`stool_upper_strut_${tag}`, [ca * L.rLegTop, L.hubY + 0.008 * S, sa * L.rLegTop], [0, L.hubY + 0.008 * S, 0], 0.016 * S, matFrame, {
            parent: baseGroup, embed: 0.018 * S, radialSeg: 8
        });
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    const ringPts = [];
    const ringSamples = lodSeg(24, 16);
    for (let i = 0; i < ringSamples; i++) {
        const a = (i / ringSamples) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rFootRing, L.ringY, Math.sin(a) * L.rFootRing]);
    }
    const footrestRing = markNamedPart(makeMesh(
        'stool_footrest_ring',
        makeTaperedTube(ringPts, L.rRingTube, ringSamples, lodSeg(10, 6), { closed: true }),
        matFrame
    ));
    baseGroup.add(footrestRing);

    const scuffPts = [];
    const scuffSegs = lodSeg(10, 6);
    for (let i = 0; i <= scuffSegs; i++) {
        const a = Math.PI * 0.28 + (i / scuffSegs) * (Math.PI * 0.44);
        scuffPts.push([Math.cos(a) * L.rFootRing, L.ringY, Math.sin(a) * L.rFootRing]);
    }
    const scuffSleeve = makeMesh(
        'stool_footrest_scuff',
        makeTaperedTube(scuffPts, L.rRingTube + 0.0035 * S, scuffSegs, lodSeg(10, 6), { capEnds: true }),
        matBrass
    );
    baseGroup.add(scuffSleeve);

    const hubMesh = markNamedPart(makeMesh('stool_spider_hub', makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [L.rHub, 0.016 * S],
        [L.rHub, 0.044 * S],
        [0.044 * S, 0.062 * S],
        [0, 0.062 * S]
    ], lodSeg(16, 10)), matFrame));
    hubMesh.position.set(0, L.hubY - 0.022 * S, 0);

    const spindleLen = (L.swivelY - L.hubY) + 0.055 * S;
    const spindlePairs = [[0, 0], [L.rSpindle, 0]];
    const threadRibs = 5;
    for (let i = 0; i < threadRibs; i++) {
        const y0 = 0.035 * S + (i / threadRibs) * (spindleLen - 0.07 * S);
        const y1 = y0 + (spindleLen - 0.07 * S) / (threadRibs * 2);
        spindlePairs.push([L.rSpindle * 1.14, y0], [L.rSpindle * 0.92, y1]);
    }
    spindlePairs.push([L.rSpindle, spindleLen], [0, spindleLen]);
    const spindleMesh = markNamedPart(makeMesh('stool_spindle_column', makeLatheProfile(spindlePairs, lodSeg(14, 10)), matBrass));
    spindleMesh.position.set(0, L.hubY - 0.015 * S, 0);

    const lockCollar = makeMesh('stool_lock_collar', makeLatheProfile([
        [0, 0],
        [0.042 * S, 0],
        [0.048 * S, 0.010 * S],
        [0.048 * S, 0.026 * S],
        [0.040 * S, 0.034 * S],
        [0, 0.034 * S]
    ], lodSeg(16, 10)), matFrame);
    lockCollar.position.set(0, L.hubY + 0.042 * S, 0);

    const glowRingPts = [];
    const glowSegs = lodSeg(20, 12);
    const rGlowRing = L.rPan * 0.56;
    for (let i = 0; i < glowSegs; i++) {
        const a = (i / glowSegs) * Math.PI * 2;
        glowRingPts.push([Math.cos(a) * rGlowRing, L.swivelY + 0.008 * S, Math.sin(a) * rGlowRing]);
    }
    const underglowRing = makeMesh(
        'stool_underglow_ring',
        makeTaperedTube(glowRingPts, 0.0065 * S, glowSegs, 6, { closed: true }),
        matGlow,
        false
    );
    baseGroup.add(hubMesh, spindleMesh, lockCollar, underglowRing);

    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const seatSwivelOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, L.swivelRad, 0] });

    const swivelPlate = makeMesh('stool_swivel_plate', makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.092 * S, 0.010 * S],
        [0.084 * S, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(16, 10)), matFrame);
    swivelPlate.position.set(0, 0, 0);

    const seatPan = markNamedPart(makeMesh('stool_seat_pan', makeLatheProfile([
        [0, 0],
        [L.rPan * 0.82, 0],
        [L.rPan * 0.96, 0.012 * S],
        [L.rPan, 0.028 * S],
        [L.rPan * 0.99, L.panH],
        [0, L.panH]
    ], lodSeg(24, 14)), matWood));
    seatPan.position.set(0, 0.018 * S, 0);

    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', makeLatheProfile([
        [0, 0],
        [L.rSeat * 0.94, 0],
        [L.rSeat, L.cushionH * 0.30],
        [L.rSeat * 0.985, L.cushionH * 0.66],
        [L.rSeat * 0.86, L.cushionH * 0.90],
        [L.rSeat * 0.45, L.cushionH * 0.99],
        [0.026 * S, L.cushionH * 0.95],
        [0, L.cushionH * 0.91]
    ], lodSeg(26, 16)), matLeather));
    seatCushion.position.set(0, L.cushionBaseLocalY - 0.004 * S, 0);

    const pipingPts = [];
    const pipeSegs = lodSeg(24, 14);
    for (let i = 0; i < pipeSegs; i++) {
        const a = (i / pipeSegs) * Math.PI * 2;
        pipingPts.push([Math.cos(a) * (L.rSeat * 0.975), L.cushionBaseLocalY + 0.004 * S, Math.sin(a) * (L.rSeat * 0.975)]);
    }
    const seatPiping = makeMesh('stool_seat_piping', makeTaperedTube(pipingPts, 0.007 * S, pipeSegs, 6, { closed: true }), matPiping);

    const seatButton = makeMesh('stool_seat_button', makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.020 * S, 0.006 * S],
        [0.012 * S, 0.011 * S],
        [0, 0.012 * S]
    ], 10), matPiping);
    seatButton.position.set(0, L.cushionBaseLocalY + L.cushionH * 0.88, 0);

    seatSwivelOff.add(swivelPlate, seatPan, seatCushion, seatPiping, seatButton);

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const studCount = 8;
    for (let i = 0; i < studCount; i++) {
        const a = (i / studCount) * Math.PI * 2 + Math.PI * 0.125;
        const stud = makeMesh(`stool_stud_${i}`, studGeo, matBrass, false);
        stud.position.set(Math.cos(a) * (L.rPan + 0.001 * S), 0.018 * S + L.panH * 0.56, Math.sin(a) * (L.rPan + 0.001 * S));
        seatSwivelOff.add(stud);
    }
    studGeo.dispose();

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', seatSwivelOff, [L.rPan * 0.44, 0.012 * S, 0.02 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-22, 0] }
    }));
    const leverStem = makeMesh('stool_lever_stem', makeTaperedTube([[0, 0, 0], [0.065 * S, -0.008 * S, 0], [0.118 * S, -0.014 * S, 0]], 0.0065 * S, 6, 6, { capEnds: true }), matBrass);
    const leverGrip = makeMesh('stool_lever_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.5)), matRubber);
    leverGrip.position.set(0.132 * S, -0.015 * S, 0);
    leverPivot.add(leverStem, leverGrip);

    const rearPlaque = makeMesh('stool_rear_plaque', makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.026 * S, 0.008 * S],
        [0.023 * S, 0.011 * S],
        [0, 0.011 * S]
    ], 14), matBrass);
    rearPlaque.rotation.x = -Math.PI * 0.5;
    rearPlaque.position.set(0, 0.018 * S + L.panH * 0.55, -L.rPan + 0.002 * S);
    seatSwivelOff.add(rearPlaque);
    mountSurfaceDecal('stool_rear_badge_decal', rearPlaque, badgeDecalMat, [0.044 * S, 0.044 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.003 * S, parent: seatSwivelOff
    });

    if (hasBackrest) {
        const backGroup = makeGroup('stool_backrest_assembly');
        seatSwivelOff.add(backGroup);

        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.095 * S;
            const bracket = makeMesh(`stool_back_bracket_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.072 * S, 0.007 * S, 1, 2.5)), matFrame);
            bracket.position.set(bx, 0.016 * S, -L.rPan * 0.68);
            backGroup.add(bracket);

            const uprightPts = [
                [bx, 0.016 * S, -L.rPan * 0.72],
                [bx * 1.06, 0.022 * S, -L.rSeat - 0.024 * S],
                [bx * 1.15, L.seatTopLocalY + 0.035 * S, L.backZLocal - 0.016 * S],
                [bx * 1.18, L.backCenterLocalY + 0.025 * S, L.backZLocal - 0.018 * S]
            ];
            const upright = markNamedPart(makeMesh(
                `stool_back_upright_${side}`,
                makeTaperedTube(uprightPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], lodSeg(14, 8), lodSeg(8, 6), { capEnds: true }),
                matFrame
            ));
            backGroup.add(upright);
        }

        const backShell = markNamedPart(makeMesh(
            'stool_back_shell',
            makeCurvedPatch(L.backW, L.backH, 0.020 * S, -1.65 / S, 0.12 / S, { segX: lodSeg(14, 10), segY: lodSeg(8, 6), oval: 0.25 }),
            matWood
        ));
        backShell.position.set(0, L.backCenterLocalY, L.backZLocal - 0.008 * S);

        const backCushion = markNamedPart(makeMesh(
            'stool_back_cushion',
            makeCurvedPatch(L.backW * 0.88, L.backH * 0.82, 0.034 * S, -1.65 / S, 0.12 / S, { segX: lodSeg(14, 10), segY: lodSeg(8, 6), oval: 0.35 }),
            matLeather
        ));
        backCushion.position.set(0, L.backCenterLocalY, L.backZLocal + 0.014 * S);
        backGroup.add(backShell, backCushion);

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        const rivetCoords = [
            [-0.112 * S, L.backCenterLocalY + 0.042 * S],
            [0.112 * S, L.backCenterLocalY + 0.042 * S],
            [-0.112 * S, L.backCenterLocalY - 0.042 * S],
            [0.112 * S, L.backCenterLocalY - 0.042 * S]
        ];
        for (let i = 0; i < rivetCoords.length; i++) {
            const [rx, ry] = rivetCoords[i];
            const zCurve = (rx * rx) * (0.82 / S);
            const rivet = makeMesh(`stool_back_rivet_${i}`, rivetGeo, matBrass, false);
            rivet.position.set(rx, ry, L.backZLocal - 0.018 * S + zCurve);
            backGroup.add(rivet);
        }
        rivetGeo.dispose();
    }

    addSocket('seat_point', seatSwivelOff, [0, L.seatTopLocalY, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', seatSwivelOff, [0, L.seatTopLocalY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(baseGroup, { name: 'col_stool_base', type: 'box', parentNode: baseGroup, layer: 'prop' });
    addAutoCollider(seatSwivelOff, { name: 'col_stool_seat', type: 'box', parentNode: seatSwivelOff, layer: 'prop' });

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