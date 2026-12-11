// Asset: cafe_bar_stool | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan cafe bar stool with splayed turned legs, brass footrest ring, swivel leather seat, and optional bentwood backrest.

export const meta = {
    id: 'cafe_bar_stool',
    name: 'Cafe Bar Stool',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'swivel_seat', 'cafe_interior'],
    sceneTags: ['stool', 'bar_stool', 'cafe', 'chair', 'furniture', 'interior', 'wood', 'leather', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'espresso_walnut', options: ['espresso_walnut', 'nordic_oak', 'bistro_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatHeight: { type: 'number', group: 'proportion', default: 0.70, min: 0.54, max: 0.78, step: 0.04 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        swivelDeg: { type: 'number', group: 'state', default: 0, min: -45, max: 45, step: 15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Espresso Walnut Stool', values: { colorway: 'espresso_walnut', accentColor: '', seatHeight: 0.70, hasBackrest: true, swivelDeg: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Nordic Counter Stool', values: { colorway: 'nordic_oak', accentColor: '', seatHeight: 0.54, hasBackrest: false, swivelDeg: 0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Bistro Iron Stool', values: { colorway: 'bistro_iron', accentColor: '', seatHeight: 0.78, hasBackrest: true, swivelDeg: 15, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Cafe Evening', values: { colorway: 'espresso_walnut', accentColor: '#FF9E2C', seatHeight: 0.70, hasBackrest: true, swivelDeg: -15, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Backless Swivel Stool', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', seatHeight: 0.66, hasBackrest: false, swivelDeg: 30, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_bistro_table', 'espresso_machine_counter', 'pendant_cafe_lamp', 'wooden_menu_chalkboard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['espresso_walnut', 'nordic_oak', 'bistro_iron'], 'espresso_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatHeight = clamp(options.seatHeight, 0.54, 0.78, 0.70);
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
        espresso_walnut: { wood: '#7A4F2B', leather: '#9A552E', piping: '#EFE3CE', brass: '#D4A24C', iron: '#343A44', rubber: '#262A30', glow: '#FF9E2C' },
        nordic_oak: { wood: '#D4B483', leather: '#5C7A67', piping: '#F5EFE4', brass: '#BCC6D0', iron: '#464E59', rubber: '#2F343C', glow: '#FFE082' },
        bistro_iron: { wood: '#4A3728', leather: '#7E2C34', piping: '#E8DCC8', brass: '#C89844', iron: '#2B3038', rubber: '#1F2329', glow: '#FF8A4C' }
    };
    const pal = PALETTES[colorway] || PALETTES.espresso_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const seatTopY = seatHeight * S;
    const cushionH = 0.088 * S;
    const seatPanH = 0.032 * S;
    const swivelH = 0.034 * S;
    const underFrameY = seatTopY - cushionH - seatPanH - swivelH;
    const footrestFrac = 0.34;
    const braceFrac = 0.44;
    const rBotSpread = 0.255 * S;
    const rTopSpread = 0.148 * S;
    const rFootrest = rBotSpread + (rTopSpread - rBotSpread) * footrestFrac;
    const rBrace = rBotSpread + (rTopSpread - rBotSpread) * braceFrac;

    const L = strictLayout({
        S, seatTopY, cushionH, seatPanH, swivelH, underFrameY,
        swivelY: underFrameY + swivelH * 0.5,
        footrestY: Math.max(0.16 * S, underFrameY * footrestFrac),
        braceY: Math.max(0.22 * S, underFrameY * braceFrac),
        rBotSpread, rTopSpread, rFootrest, rBrace,
        rSeat: 0.198 * S,
        rApron: 0.166 * S,
        rLegBot: 0.0155 * S,
        rLegTop: 0.0245 * S,
        backW: 0.345 * S,
        backH: 0.165 * S,
        backCenterY: cushionH + 0.165 * S,
        backCenterZ: -0.188 * S,
        swivelRad: (swivelDeg * Math.PI) / 180
    });

    const matWood = makeMat('mat_stool_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_stool_leather', 'primary_surface', {
        color: pal.leather, roughness: colorway === 'nordic_oak' ? 0.78 : 0.60, metalness: 0.03,
        microKind: colorway === 'nordic_oak' ? 'cloth_fold' : 'leather'
    });
    const matPiping = makeMat('mat_stool_piping', 'cloth_accent', {
        color: pal.piping, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_stool_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_stool_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_stool_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_stool_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BD6A';
        ctx.lineWidth = Math.max(4, Math.round(h * 0.06));
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5DFAA';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.fillText('CAFE ROASTERY', w * 0.5, h * 0.38, w * 0.84);
        ctx.font = `600 ${Math.round(h * 0.20)}px sans-serif`;
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('EST. 1928  ·  ARTISAN', w * 0.5, h * 0.72, w * 0.82);
    }, { width: 512, height: 192, roughness: 0.30, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.espresso_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stool_wood) matByName.mat_stool_wood.color.set(p.wood);
        if (matByName.mat_stool_leather) matByName.mat_stool_leather.color.set(p.leather);
        if (matByName.mat_stool_piping) matByName.mat_stool_piping.color.set(p.piping);
        if (matByName.mat_stool_brass) matByName.mat_stool_brass.color.set(p.brass);
        if (matByName.mat_stool_iron) matByName.mat_stool_iron.color.set(p.iron);
        if (matByName.mat_stool_glow) {
            matByName.mat_stool_glow.color.set(g);
            setDayEmissive(matByName.mat_stool_glow, g, 0.12);
            setNightEmissive(matByName.mat_stool_glow, g, 1.45);
        }
    });

    // 1. Base: 4 splayed turned legs, rubber glides, brass ferrules, and upper leg collars
    const footPadGeo = makeLatheProfile([
        [0, 0], [0.019 * S, 0], [0.020 * S, 0.008 * S], [0.017 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legTags = ['fl', 'bl', 'br', 'fr'];
    const legTopPts = [];
    const legBracePts = [];

    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const tag = legTags[i];
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const botPt = [cosA * L.rBotSpread, 0.010 * S, sinA * L.rBotSpread];
        const topPt = [cosA * L.rTopSpread, L.underFrameY - 0.004 * S, sinA * L.rTopSpread];
        const ferT = 0.14;
        const ferTopPt = [
            botPt[0] + (topPt[0] - botPt[0]) * ferT,
            botPt[1] + (topPt[1] - botPt[1]) * ferT,
            botPt[2] + (topPt[2] - botPt[2]) * ferT
        ];
        const colT = 0.90;
        const colBotPt = [
            botPt[0] + (topPt[0] - botPt[0]) * colT,
            botPt[1] + (topPt[1] - botPt[1]) * colT,
            botPt[2] + (topPt[2] - botPt[2]) * colT
        ];
        const footT = (L.footrestY - botPt[1]) / (topPt[1] - botPt[1]);
        const footPt = [
            botPt[0] + (topPt[0] - botPt[0]) * footT,
            L.footrestY,
            botPt[2] + (topPt[2] - botPt[2]) * footT
        ];
        const braceT = (L.braceY - botPt[1]) / (topPt[1] - botPt[1]);
        legBracePts.push([
            botPt[0] + (topPt[0] - botPt[0]) * braceT,
            L.braceY,
            botPt[2] + (topPt[2] - botPt[2]) * braceT
        ]);
        legTopPts.push(topPt);

        const pad = makeMesh(`stool_foot_pad_${tag}`, footPadGeo, matRubber);
        pad.position.set(botPt[0], 0, botPt[2]);
        animGroup.add(pad);

        const leg = markNamedPart(makeStrutBetween(`stool_leg_${tag}`, botPt, topPt, [L.rLegBot, L.rLegTop], matWood, {
            parent: animGroup, embedA: 0.008 * S, embedB: 0.018 * S, radialSeg: 12
        }));
        void leg;

        makeStrutBetween(`stool_ferrule_${tag}`, botPt, ferTopPt, [L.rLegBot + 0.003 * S, L.rLegBot + 0.0045 * S], matBrass, {
            parent: animGroup, embedA: 0.002 * S, embedB: 0.002 * S, radialSeg: 12
        });

        makeStrutBetween(`stool_leg_collar_${tag}`, colBotPt, topPt, [L.rLegTop + 0.004 * S, L.rLegTop + 0.006 * S], matIron, {
            parent: animGroup, embedA: 0.002 * S, embedB: 0.010 * S, radialSeg: 10
        });

        const clampMesh = makeMesh(`stool_footrest_clamp_${tag}`, makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.007 * S, 2, 2.4), matBrass);
        clampMesh.position.set(footPt[0], footPt[1], footPt[2]);
        clampMesh.rotation.y = -ang;
        animGroup.add(clampMesh);
    }
    footPadGeo.dispose();

    // 2. Brass circular footrest ring + crossed cast-iron tension stretchers + center hub
    const ringPts = [];
    const ringSegs = 28;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(a) * (L.rFootrest + 0.004 * S), L.footrestY, Math.sin(a) * (L.rFootrest + 0.004 * S)]);
    }
    const footrestRing = markNamedPart(makeMesh('stool_footrest_ring', makeTaperedTube(ringPts, 0.0115 * S, 36, 10, { closed: true }), matBrass));
    animGroup.add(footrestRing);

    makeStrutBetween('stool_cross_brace_a',
        [legBracePts[0][0], L.braceY - 0.006 * S, legBracePts[0][2]],
        [legBracePts[2][0], L.braceY - 0.006 * S, legBracePts[2][2]],
        0.0095 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 }
    );
    makeStrutBetween('stool_cross_brace_b',
        [legBracePts[1][0], L.braceY + 0.008 * S, legBracePts[1][2]],
        [legBracePts[3][0], L.braceY + 0.008 * S, legBracePts[3][2]],
        0.0095 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 }
    );
    const centerHubGeo = makeLatheProfile([
        [0, -0.022 * S], [0.026 * S, -0.022 * S], [0.032 * S, 0], [0.026 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const centerHub = makeMesh('stool_center_hub', centerHubGeo, matBrass);
    centerHub.position.set(0, L.braceY + 0.001 * S, 0);
    animGroup.add(centerHub);
    centerHubGeo.dispose();

    // 3. Under-seat turned wooden apron, swivel bearing housing, ambient LED rim, and side brass bag hook
    const apronGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rApron - 0.010 * S, -0.032 * S], [L.rApron, -0.022 * S],
        [L.rApron, 0.008 * S], [L.rApron - 0.008 * S, 0.014 * S], [0, 0.014 * S]
    ], 24);
    const apronMesh = markNamedPart(makeMesh('stool_apron_ring', apronGeo, matWood));
    apronMesh.position.set(0, L.underFrameY, 0);
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const housingGeo = makeLatheProfile([
        [0, -0.008 * S], [0.095 * S, -0.008 * S], [0.098 * S, 0.008 * S],
        [0.064 * S, 0.014 * S], [0.064 * S, L.swivelH + 0.008 * S], [0, L.swivelH + 0.008 * S]
    ], 18);
    const housingMesh = markNamedPart(makeMesh('stool_swivel_housing', housingGeo, matIron));
    housingMesh.position.set(0, L.underFrameY + 0.006 * S, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const boltGeo = makeLatheProfile([
        [0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]
    ], 6);
    for (let i = 0; i < 4; i++) {
        const a = legAngles[i];
        const bolt = makeMesh(`stool_housing_bolt_${legTags[i]}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(a) * 0.078 * S, L.underFrameY + 0.010 * S, Math.sin(a) * 0.078 * S);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const glowPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        glowPts.push([Math.cos(a) * (L.rApron - 0.018 * S), L.underFrameY - 0.034 * S, Math.sin(a) * (L.rApron - 0.018 * S)]);
    }
    const underGlowRing = makeMesh('stool_under_glow_ring', makeTaperedTube(glowPts, 0.0045 * S, 30, 6, { closed: true }), matGlow, false);
    animGroup.add(underGlowRing);

    // Asymmetric cafe detail: brass bag hook on +X side under apron
    const hookBoss = makeMesh('stool_bag_hook_boss', makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5), matBrass);
    hookBoss.position.set(L.rApron - 0.002 * S, L.underFrameY - 0.012 * S, 0);
    const hookPts = [
        [L.rApron - 0.004 * S, L.underFrameY - 0.012 * S, 0],
        [L.rApron + 0.024 * S, L.underFrameY - 0.016 * S, 0],
        [L.rApron + 0.036 * S, L.underFrameY - 0.044 * S, 0],
        [L.rApron + 0.022 * S, L.underFrameY - 0.062 * S, 0],
        [L.rApron + 0.042 * S, L.underFrameY - 0.056 * S, 0]
    ];
    const bagHook = markNamedPart(makeMesh('stool_bag_hook', makeTaperedTube(hookPts, [0.006 * S, 0.0055 * S, 0.005 * S, 0.005 * S, 0.0065 * S], 14, 8), matBrass));
    animGroup.add(hookBoss, bagHook);

    // 4. Articulated Swivel Seat Assembly (zeroed pivot + offset sink)
    const seatSwivelPivot = markNamedPart(mountPivotAtLocal('seat_swivel_pivot', animGroup, [0, L.swivelY, 0], {
        role: 'seat_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const seatSwivelOff = makeOffsetGroup(seatSwivelPivot, 'seat_swivel_offset', { rot: [0, L.swivelRad, 0] });

    const panBotY = L.swivelH * 0.5 - 0.006 * S;
    const panTopY = panBotY + L.seatPanH;
    const seatPanGeo = makeLatheProfile([
        [0, panBotY], [L.rSeat - 0.022 * S, panBotY], [L.rSeat, panBotY + 0.012 * S],
        [L.rSeat + 0.004 * S, panTopY - 0.004 * S], [L.rSeat - 0.006 * S, panTopY], [0, panTopY]
    ], 28);
    const seatPan = markNamedPart(makeMesh('stool_seat_pan', seatPanGeo, matWood));
    seatSwivelOff.add(seatPan);
    seatPanGeo.dispose();

    // Plump vinyl-chibi leather seat cushion
    const cBot = panTopY - 0.006 * S;
    const cTop = panTopY + L.cushionH;
    const cushionGeo = makeLatheProfile([
        [0, cBot],
        [L.rSeat - 0.008 * S, cBot],
        [L.rSeat + 0.006 * S, cBot + L.cushionH * 0.28],
        [L.rSeat + 0.008 * S, cBot + L.cushionH * 0.62],
        [L.rSeat - 0.014 * S, cBot + L.cushionH * 0.88],
        [L.rSeat * 0.56, cTop - 0.002 * S],
        [0.030 * S, cTop - 0.008 * S],
        [0, cTop - 0.010 * S]
    ], 28);
    const seatCushion = markNamedPart(makeMesh('stool_seat_cushion', cushionGeo, matLeather));
    seatSwivelOff.add(seatCushion);
    cushionGeo.dispose();

    // Cream contrast welt piping ring around cushion crown edge
    const pipePts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        pipePts.push([Math.cos(a) * (L.rSeat - 0.002 * S), cBot + L.cushionH * 0.78, Math.sin(a) * (L.rSeat - 0.002 * S)]);
    }
    const weltPiping = makeMesh('stool_seat_piping', makeTaperedTube(pipePts, 0.0065 * S, 32, 8, { closed: true }), matPiping);
    seatSwivelOff.add(weltPiping);

    // Center tufted leather button (top-down focal detail)
    const btnGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0.002 * S], [0.023 * S, 0.009 * S], [0.014 * S, 0.014 * S], [0, 0.015 * S]
    ], 14);
    const seatBtn = makeMesh('stool_seat_button', btnGeo, matBrass);
    seatBtn.position.set(0, cTop - 0.012 * S, 0);
    seatSwivelOff.add(seatBtn);
    btnGeo.dispose();

    // 8 chunky 1.5x brass upholstery studs around seat skirt
    const tackGeo = makeLatheProfile([
        [0, 0], [0.0085 * S, 0], [0.008 * S, 0.005 * S], [0, 0.008 * S]
    ], 8);
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const tack = makeMesh(`stool_tack_${i + 1}`, tackGeo, matBrass);
        tack.position.set(Math.cos(a) * (L.rSeat + 0.002 * S), cBot + L.cushionH * 0.22, Math.sin(a) * (L.rSeat + 0.002 * S));
        tack.rotation.set(0, -a, -Math.PI * 0.5);
        seatSwivelOff.add(tack);
    }
    tackGeo.dispose();

    // 5. Optional Curved Steam-Bent Backrest + Brass Stanchions + Rear Maker Plaque
    if (hasBackrest) {
        const backMidY = panTopY + L.backCenterY;
        const backBotY = backMidY - L.backH * 0.35;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.088 * S;
            const bracket = makeMesh(`stool_back_bracket_${tag}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.068 * S, 0.005 * S, 1, 2.5), matIron);
            bracket.position.set(bx, panBotY + 0.002 * S, -L.rSeat + 0.038 * S);
            seatSwivelOff.add(bracket);

            const postPts = [
                [bx, panBotY + 0.004 * S, -L.rSeat + 0.030 * S],
                [bx, panBotY + 0.010 * S, -L.rSeat - 0.016 * S],
                [bx * 1.06, panTopY + 0.065 * S, L.backCenterZ - 0.022 * S],
                [bx * 1.10, backMidY, L.backCenterZ - 0.004 * S]
            ];
            const post = markNamedPart(makeMesh(`stool_back_post_${tag}`, makeTaperedTube(postPts, [0.0105 * S, 0.010 * S, 0.0095 * S, 0.009 * S], 18, 10), matIron));
            seatSwivelOff.add(post);

            const rivet = makeMesh(`stool_back_rivet_${tag}`, makeLatheProfile([[0, 0], [0.010 * S, 0], [0.009 * S, 0.007 * S], [0, 0.010 * S]], 8), matBrass);
            rivet.position.set(bx * 1.10, backMidY, L.backCenterZ - 0.018 * S);
            rivet.rotation.x = -Math.PI * 0.5;
            seatSwivelOff.add(rivet);
        }

        // Curved walnut backrest shell (negative curvX bends edges forward toward +Z to cradle sitter)
        const backWoodGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.backW, L.backH, 0.026 * S, -0.52, 0.06, { segX: 14, segY: 8, oval: 0.20 }));
        const backWood = markNamedPart(makeMesh('stool_backrest_wood', backWoodGeo, matWood));
        backWood.position.set(0, backMidY, L.backCenterZ);
        seatSwivelOff.add(backWood);

        // Upholstered leather inner pad stepped cleanly forward (+Z)
        const backPadGeo = makeCurvedPatch(L.backW * 0.86, L.backH * 0.76, 0.028 * S, -0.50, 0.05, { segX: 12, segY: 6, oval: 0.24 });
        const backPad = markNamedPart(makeMesh('stool_backrest_pad', backPadGeo, matLeather));
        backPad.position.set(0, backMidY, L.backCenterZ + 0.018 * S);
        seatSwivelOff.add(backPad);

        // Back-3/4 focal detail: brass cafe maker plaque + decal on -Z outer face
        const rearPlaque = markNamedPart(makeMesh('stool_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass));
        rearPlaque.position.set(0, backBotY + 0.046 * S, L.backCenterZ - 0.018 * S);
        seatSwivelOff.add(rearPlaque);
        mountSurfaceDecal('stool_plaque_decal', rearPlaque, matPlaqueDecal, [0.106 * S, 0.036 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatSwivelOff
        });
    } else {
        // Back-3/4 focal detail when backless: compact brass badge on rear seat skirt
        const skirtBadge = makeMesh('stool_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matBrass);
        skirtBadge.position.set(0, panBotY + L.seatPanH * 0.5, -L.rSeat - 0.004 * S);
        seatSwivelOff.add(skirtBadge);
        mountSurfaceDecal('stool_plaque_decal', skirtBadge, matPlaqueDecal, [0.072 * S, 0.022 * S], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: seatSwivelOff
        });
    }

    // 6. Standard Sockets & Analytical Collider
    addSocket('seat_point', seatSwivelOff, [0, cTop - 0.006 * S, 0], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup', 'vfx_status']
    });
    addSocket('bag_hook_slot', animGroup, [L.rApron + 0.032 * S, L.underFrameY - 0.056 * S, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_stool_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}