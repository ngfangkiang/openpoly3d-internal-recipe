// Asset: counter_bar_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted cozy bistro counter bar stool with splayed turned legs, 360° brass footrest ring, swivel seat & optional curved bentwood backrest.
export const meta = {
    id: 'counter_bar_stool',
    name: 'Counter Bar Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_stool', 'swivel_seat', 'surface_placement'],
    sceneTags: ['bar_stool', 'counter_stool', 'chair', 'seating', 'furniture', 'cafe', 'bistro', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_cognac', options: ['walnut_cognac', 'espresso_olive', 'birch_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.66, min: 0.58, max: 0.76, step: 0.03 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        swivelAmount: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Cognac Bistro', values: { colorway: 'walnut_cognac', accentColor: '', seatHeight: 0.66, hasBackrest: true, swivelAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Backless Cafe Stool', values: { colorway: 'birch_cream', accentColor: '', seatHeight: 0.58, hasBackrest: false, swivelAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Espresso Lounge Stool', values: { colorway: 'espresso_olive', accentColor: '', seatHeight: 0.76, hasBackrest: true, swivelAmount: 0.5, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Bistro Glow', values: { colorway: 'walnut_cognac', accentColor: '#FF9E2C', seatHeight: 0.69, hasBackrest: true, swivelAmount: -0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Birch Counter Stool', values: { colorway: 'birch_cream', accentColor: '#00E5FF', seatHeight: 0.66, hasBackrest: false, swivelAmount: 0.25, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bistro_counter_table', 'espresso_coffee_machine', 'pendant_brass_lamp', 'dining_side_chair'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_cognac', 'espresso_olive', 'birch_cream'], 'walnut_cognac');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.58, 0.76, 0.66);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const swivelAmount = clamp(options.swivelAmount, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatHeight, hasBackrest, swivelAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_cognac: { wood: '#7C4D2B', leather: '#A8552E', stitch: '#E3C396', brass: '#D4A24C', iron: '#343A42', rubber: '#262A30', glow: '#FF9E2C' },
        espresso_olive: { wood: '#4A3122', leather: '#4D6144', stitch: '#C9B38C', brass: '#C89B54', iron: '#2A2E35', rubber: '#22252A', glow: '#FF9E2C' },
        birch_cream: { wood: '#D6B68B', leather: '#EFE4D2', stitch: '#9C7853', brass: '#C2CDD8', iron: '#48505C', rubber: '#333942', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_cognac;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatY = seatHeight * S;
    const panThick = 0.036 * S;
    const cushionH = 0.068 * S;
    const swivelY = seatY - cushionH - panThick + 0.012 * S;
    const L = strictLayout({
        S,
        seatY,
        panThick,
        cushionH,
        swivelY,
        apronY: swivelY - 0.036 * S,
        ringY: clamp(seatHeight * 0.34, 0.19, 0.27, 0.23) * S,
        rSeat: 0.195 * S,
        rCushion: 0.184 * S,
        rTopLeg: 0.138 * S,
        rBotLeg: 0.228 * S,
        rRing: 0.205 * S,
        rHub: 0.115 * S,
        glideH: 0.014 * S,
        backH: 0.145 * S,
        backW: 0.34 * S,
        backCenterY: cushionH + panThick + 0.165 * S,
        backZ: -0.172 * S,
        swivelRad: swivelAmount * (Math.PI * 0.22),
        hasBackrest: hasBackrest ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood' });
    const matLeather = makeMat('mat_stool_leather', 'primary_surface', { color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matStitch = makeMat('mat_stool_stitch', 'cloth_accent', { color: pal.stitch, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_stool_iron', 'secondary_trim', { color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84 });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_stool_medallion', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B964';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = w * 0.015;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F3D28B';
        ctx.font = `bold ${Math.round(w * 0.15)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', cx, cy - h * 0.10, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('EST. 1968', cx, cy + h * 0.14, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_cognac;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_stitch) matByName.mat_stool_stitch.color.set(p.stitch);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_iron) matByName.mat_stool_iron.color.set(p.iron);
        if (matByName.mat_stool_rubber) matByName.mat_stool_rubber.color.set(p.rubber);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.12);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // ---- 1. Base Apron Hub, Swivel Housing & Ambient Glow Ring ----
    const apronHubGeo = makeLatheProfile([
        [0, 0], [L.rHub * 0.88, 0], [L.rHub, 0.012 * S],
        [L.rHub, 0.044 * S], [L.rHub * 0.90, 0.056 * S], [0, 0.056 * S]
    ], 16);
    const apronHub = markNamedPart(makeMesh('stool_apron_hub', apronHubGeo, matWood));
    apronHub.position.set(0, L.apronY - 0.026 * S, 0);
    animGroup.add(apronHub);
    apronHubGeo.dispose();

    const swivelBaseGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.102 * S, 0.010 * S],
        [0.088 * S, 0.024 * S], [0.068 * S, 0.036 * S], [0, 0.036 * S]
    ], 16);
    const swivelBase = markNamedPart(makeMesh('stool_swivel_base', swivelBaseGeo, matIron));
    swivelBase.position.set(0, L.swivelY - 0.020 * S, 0);
    animGroup.add(swivelBase);
    swivelBaseGeo.dispose();

    const glowRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        glowRingPts.push([Math.cos(a) * (L.rHub * 0.94), L.apronY + 0.024 * S, Math.sin(a) * (L.rHub * 0.94)]);
    }
    const glowRing = makeMesh('stool_under_glow_ring', makeTaperedTube(glowRingPts, 0.0055 * S, 24, 6, { closed: true }), matGlow, false);
    animGroup.add(glowRing);

    // ---- 2. Splayed Turned Legs, Ferrules, Floor Glides & Stretchers ----
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legTags = ['fl', 'bl', 'br', 'fr'];
    const legRingPts = [];

    const glideGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.021 * S, L.glideH * 0.75], [0.018 * S, L.glideH], [0, L.glideH]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.0175 * S, 0], [0.0215 * S, 0.068 * S], [0.019 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [0.027 * S, 0], [0.028 * S, 0.024 * S], [0.026 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.011 * S], [0, 0.011 * S]
    ], 6);

    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const tag = legTags[i];
        const cosA = Math.cos(ang), sinA = Math.sin(ang);

        const pBot = [cosA * L.rBotLeg, L.glideH * 0.65, sinA * L.rBotLeg];
        const pTop = [cosA * L.rTopLeg, L.apronY + 0.006 * S, sinA * L.rTopLeg];

        const leg = markNamedPart(makeStrutBetween(`stool_leg_${tag}`, pBot, pTop, [0.017 * S, 0.024 * S], matWood, {
            embedA: 0.004 * S, embedB: 0.022 * S, radialSeg: 12, parent: animGroup
        }));

        const glide = makeMesh(`stool_glide_${tag}`, glideGeo, matRubber);
        glide.position.set(cosA * L.rBotLeg, 0, sinA * L.rBotLeg);
        animGroup.add(glide);

        const dx = pTop[0] - pBot[0], dy = pTop[1] - pBot[1], dz = pTop[2] - pBot[2];
        const legLen = Math.hypot(dx, dy, dz);
        const dirY = new THREE.Vector3(dx / legLen, dy / legLen, dz / legLen);
        const legQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirY);

        const fer = makeMesh(`stool_ferrule_${tag}`, ferruleGeo, matBrass);
        fer.position.set(pBot[0], L.glideH * 0.85, pBot[2]);
        fer.quaternion.copy(legQuat);
        animGroup.add(fer);

        const tRing = (L.ringY - pBot[1]) / dy;
        const rx = pBot[0] + dx * tRing;
        const rz = pBot[2] + dz * tRing;
        legRingPts.push([rx, L.ringY, rz]);

        const collar = makeMesh(`stool_ring_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(rx, L.ringY - 0.014 * S, rz);
        collar.quaternion.copy(legQuat);
        animGroup.add(collar);

        const bolt = makeMesh(`stool_ring_bolt_${tag}`, boltGeo, matBrass);
        bolt.position.set(rx + cosA * 0.025 * S, L.ringY, rz + sinA * 0.025 * S);
        bolt.rotation.set(0, -ang + Math.PI * 0.5, -Math.PI * 0.5);
        animGroup.add(bolt);

        // Under-seat radial wooden gusset arm tying each leg top solidly into apron hub
        makeStrutBetween(`stool_gusset_${tag}`, [cosA * (L.rHub * 0.65), L.apronY, sinA * (L.rHub * 0.65)], pTop, [0.020 * S, 0.022 * S], matWood, {
            embed: 0.016 * S, radialSeg: 8, parent: animGroup
        });

        // Diagonal iron tie-rod from lower leg up to central swivel housing
        const tTie = 0.56;
        const pTie = [pBot[0] + dx * tTie, pBot[1] + dy * tTie, pBot[2] + dz * tTie];
        makeStrutBetween(`stool_xbrace_${tag}`, pTie, [0, L.apronY - 0.012 * S, 0], 0.0085 * S, matIron, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
    }
    glideGeo.dispose(); ferruleGeo.dispose(); collarGeo.dispose(); boltGeo.dispose();

    // Wooden cross-stretchers between adjacent legs slightly below the brass ring
    for (let i = 0; i < 4; i++) {
        const a = legRingPts[i];
        const b = legRingPts[(i + 1) % 4];
        makeStrutBetween(`stool_stretcher_${i + 1}`, [a[0], L.ringY - 0.036 * S, a[2]], [b[0], L.ringY - 0.036 * S, b[2]], 0.0135 * S, matWood, {
            embed: 0.014 * S, radialSeg: 10, parent: animGroup
        });
    }

    // 360-degree brushed brass footrest ring
    const ringRadius = Math.hypot(legRingPts[0][0], legRingPts[0][2]) + 0.018 * S;
    const ringCtrlPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        ringCtrlPts.push([Math.cos(a) * ringRadius, L.ringY, Math.sin(a) * ringRadius]);
    }
    const footrestRing = markNamedPart(makeMesh('stool_footrest_ring', makeTaperedTube(ringCtrlPts, 0.0115 * S, 32, 10, { closed: true }), matBrass));
    animGroup.add(footrestRing);

    // ---- 3. Articulated Adjustment Lever (`hinge_mechanism` contract) ----
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.088 * S, L.swivelY - 0.004 * S, 0.015 * S], {
        role: 'height_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-28, 0] }, defaultOpenRatio: 0
    }));
    const leverArm = makeStrutBetween('stool_lever_arm', [0, 0, 0], [-0.095 * S, -0.014 * S, 0], 0.0065 * S, matIron, {
        embedA: 0.015 * S, embedB: 0.008 * S, radialSeg: 8, parent: leverPivot
    });
    const leverKnob = makeMesh('stool_lever_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.016 * S, 0.028 * S, 0.006 * S, 2, L.smooth)), matBrass);
    leverKnob.position.set(-0.105 * S, -0.016 * S, 0);
    leverPivot.add(leverKnob);

    // ---- 4. Swivel Seat Assembly (`seat_swivel_pivot` -> `seat_swivel_offset`) ----
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));
    const seatSwivelOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, L.swivelRad, 0] });

    // Iron under-seat mounting spider plate + 4 brass corner bolts
    const spiderPlate = makeMesh('stool_spider_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.016 * S, 0.18 * S, 0.008 * S, 2, 2.5)), matIron);
    spiderPlate.position.set(0, 0.008 * S, 0);
    seatSwivelOff.add(spiderPlate);

    const spiderBoltGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.008 * S], [0, 0.010 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const sb = makeMesh(`stool_spider_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spiderBoltGeo, matBrass);
            sb.position.set(sx * 0.068 * S, -0.002 * S, sz * 0.068 * S);
            seatSwivelOff.add(sb);
        }
    }
    spiderBoltGeo.dispose();

    // Sculpted bentwood seat pan
    const panGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rSeat * 0.78, 0.008 * S], [L.rSeat * 0.96, 0.018 * S],
        [L.rSeat, 0.032 * S], [L.rSeat * 0.97, L.panThick + 0.006 * S],
        [L.rSeat * 0.88, L.panThick + 0.006 * S], [0, L.panThick]
    ], 24);
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', panGeo, matWood));
    seatSwivelOff.add(seatPan);
    panGeo.dispose();

    // Plump upholstered leather cushion with subtle ergonomic crown & center tuft dip
    const cushBaseY = L.panThick - 0.002 * S;
    const cushTopY = cushBaseY + L.cushionH;
    const cushionGeo = makeLatheProfile([
        [0, cushBaseY], [L.rCushion * 0.94, cushBaseY],
        [L.rCushion * 1.01, cushBaseY + L.cushionH * 0.28],
        [L.rCushion * 1.00, cushBaseY + L.cushionH * 0.64],
        [L.rCushion * 0.86, cushBaseY + L.cushionH * 0.92],
        [L.rCushion * 0.50, cushTopY],
        [L.rCushion * 0.14, cushTopY - 0.005 * S],
        [0, cushTopY - 0.009 * S]
    ], 26);
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matLeather));
    seatSwivelOff.add(seatCushion);
    cushionGeo.dispose();

    // Contrasting saddle-stitch piping welt around the cushion rim
    const weltPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        weltPts.push([Math.cos(a) * (L.rCushion * 0.995), cushBaseY + L.cushionH * 0.68, Math.sin(a) * (L.rCushion * 0.995)]);
    }
    const seatPiping = makeMesh('stool_seat_piping', makeTaperedTube(weltPts, 0.0055 * S, 28, 7, { closed: true }), matStitch);
    seatSwivelOff.add(seatPiping);

    // Center tufted leather button + 4 subtle stitched creases (top-down focal detail)
    const tuftGeo = makeLatheProfile([
        [0, 0], [0.017 * S, 0], [0.018 * S, 0.006 * S], [0.012 * S, 0.011 * S], [0, 0.012 * S]
    ], 12);
    const tuftButton = makeMesh('stool_tuft_button', tuftGeo, matStitch);
    tuftButton.position.set(0, cushTopY - 0.010 * S, 0);
    seatSwivelOff.add(tuftButton);
    tuftGeo.dispose();

    // 8 Brass upholstery tacks around the lower wood-to-leather trim
    const tackGeo = makeLatheProfile([[0, 0], [0.0075 * S, 0], [0.007 * S, 0.004 * S], [0, 0.007 * S]], 8);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const tack = makeMesh(`stool_tack_${i}`, tackGeo, matBrass);
        tack.position.set(Math.cos(a) * (L.rSeat * 0.985), L.panThick * 0.72, Math.sin(a) * (L.rSeat * 0.985));
        tack.rotation.set(0, -a + Math.PI * 0.5, -Math.PI * 0.5);
        seatSwivelOff.add(tack);
    }
    tackGeo.dispose();

    // ---- 5. Curved Bentwood & Leather Backrest (`hasBackrest` Structure Knob) ----
    const backGroup = makeGroup('stool_backrest_group');
    seatSwivelOff.add(backGroup);

    const bezelGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.007 * S], [0.029 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);

    if (hasBackrest) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.048 * S, 0.007 * S, 2, 2.5));
        const rivetGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.0055 * S, 0.004 * S], [0, 0.006 * S]], 8);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * 0.098 * S;
            const postPts = [
                [px, 0.018 * S, -L.rSeat * 0.62],
                [px * 1.06, L.panThick + 0.025 * S, -L.rSeat * 0.96],
                [px * 1.12, L.backCenterY - 0.045 * S, L.backZ - 0.016 * S],
                [px * 1.14, L.backCenterY + 0.020 * S, L.backZ - 0.010 * S]
            ];
            const post = markNamedPart(makeMesh(`stool_back_post_${tag}`, makeTaperedTube(postPts, [0.015 * S, 0.014 * S, 0.013 * S, 0.012 * S], 16, 10), matWood));
            backGroup.add(post);

            const bracket = makeMesh(`stool_back_bracket_${tag}`, bracketGeo, matBrass);
            bracket.position.set(px, 0.016 * S, -L.rSeat * 0.64);
            backGroup.add(bracket);

            const revTop = makeMesh(`stool_back_rivet_${tag}_top`, rivetGeo, matBrass);
            revTop.position.set(px * 1.13, L.backCenterY + 0.012 * S, L.backZ - 0.022 * S);
            revTop.rotation.x = -Math.PI * 0.5;
            const revBot = makeMesh(`stool_back_rivet_${tag}_bot`, rivetGeo, matBrass);
            revBot.position.set(px * 1.11, L.backCenterY - 0.032 * S, L.backZ - 0.022 * S);
            revBot.rotation.x = -Math.PI * 0.5;
            backGroup.add(revTop, revBot);
        }
        bracketGeo.dispose(); rivetGeo.dispose();

        // Ergonomic curved bentwood outer shell (negative curvX wraps wings forward toward +Z)
        const backShellGeo = makeCurvedPatch(L.backW, L.backH, 0.024 * S, -0.92, 0.14, { segX: 16, segY: 8, oval: 0.18 });
        const backShell = markNamedPart(makeMesh('stool_back_shell', backShellGeo, matWood));
        backShell.position.set(0, L.backCenterY, L.backZ);
        backGroup.add(backShell);
        backShellGeo.dispose();

        // Nested upholstered leather lumbar cushion on the +Z inner face
        const backPadGeo = makeCurvedPatch(L.backW * 0.88, L.backH * 0.78, 0.026 * S, -0.92, 0.14, { segX: 14, segY: 6, oval: 0.22 });
        const backPad = markNamedPart(makeMesh('stool_back_pad', backPadGeo, matLeather));
        backPad.position.set(0, L.backCenterY, L.backZ + 0.020 * S);
        backGroup.add(backPad);
        backPadGeo.dispose();

        // Rear brushed brass grab rail for pulling the stool out from a counter (back_34 detail)
        const handlePts = [
            [-0.075 * S, L.backCenterY + 0.044 * S, L.backZ - 0.008 * S],
            [-0.072 * S, L.backCenterY + 0.044 * S, L.backZ - 0.038 * S],
            [0, L.backCenterY + 0.046 * S, L.backZ - 0.042 * S],
            [0.072 * S, L.backCenterY + 0.044 * S, L.backZ - 0.038 * S],
            [0.075 * S, L.backCenterY + 0.044 * S, L.backZ - 0.008 * S]
        ];
        const grabHandle = makeMesh('stool_back_handle', makeTaperedTube(handlePts, 0.0075 * S, 18, 8), matBrass);
        backGroup.add(grabHandle);

        // Rear maker's brass medallion + 256px circular decal on -Z outer backrest
        const medallionBezel = makeMesh('stool_back_medallion', bezelGeo, matBrass);
        medallionBezel.rotation.x = -Math.PI * 0.5;
        medallionBezel.position.set(0, L.backCenterY - 0.012 * S, L.backZ - 0.010 * S);
        backGroup.add(medallionBezel);
        mountSurfaceDecal('stool_back_decal', medallionBezel, matMedallion, [0.052 * S, 0.052 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: backGroup
        });
    } else {
        // Backless variant still carries a rear maker's brass medallion on the seat pan (-Z)
        const rearMedallion = makeMesh('stool_pan_medallion', bezelGeo, matBrass);
        rearMedallion.rotation.x = -Math.PI * 0.5;
        rearMedallion.scale.set(0.68, 0.68, 0.68);
        rearMedallion.position.set(0, L.panThick * 0.55, -L.rSeat * 0.96);
        seatSwivelOff.add(rearMedallion);
    }
    bezelGeo.dispose();

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('seat_point', seatSwivelOff, [0, cushTopY, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('top_stack', seatSwivelOff, [0, cushTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasBackrest) {
        addAutoCollider(backGroup, { name: 'col_stool_backrest', type: 'box', parentNode: seatSwivelOff, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}