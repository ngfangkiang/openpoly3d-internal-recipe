// Asset: modular_metal_ramp | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_metal_ramp',
    name: 'Modular Metal Ramp',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_ramp', 'industrial_access'],
    sceneTags: ['warehouse', 'industrial', 'metal', 'ramp', 'modular', 'platform', 'logistics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'scifi_gunmetal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.2 },
        treadCount: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        guardRails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Standard Loading Ramp', values: { colorway: 'industrial_steel', accentColor: '', rampHeight: 1.0, treadCount: 6, guardRails: true, nightMode: false } },
        compact_min: { label: 'Low Bare Access Ramp', values: { colorway: 'industrial_steel', accentColor: '', rampHeight: 0.6, treadCount: 4, guardRails: false, nightMode: false } },
        grand_max: { label: 'Tall Heavy Hazard Ramp', values: { colorway: 'hazard_yellow', accentColor: '', rampHeight: 1.4, treadCount: 8, guardRails: true, nightMode: false } },
        night_or_state: { label: 'Night Shift LED Ramp', values: { colorway: 'scifi_gunmetal', accentColor: '#FF9E2C', rampHeight: 1.0, treadCount: 8, guardRails: true, nightMode: true } },
        alt_silhouette: { label: 'Open-Side Dock Ramp', values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', rampHeight: 1.2, treadCount: 6, guardRails: false, nightMode: false } }
    },
    relatedAssets: ['modular_metal_platform', 'warehouse_pallet_rack', 'industrial_safety_railing', 'heavy_cargo_pallet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'scifi_gunmetal'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 0.6, 1.4, 1.0);
    const treadCount = clampInt(options.treadCount, 4, 8, 6);
    const guardRails = options.guardRails !== undefined ? Boolean(options.guardRails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, treadCount, guardRails, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_steel: { deck: '#6D7784', frame: '#47505C', trim: '#D8A328', hardware: '#B8C4D0', rubber: '#2B3038', led: '#FF9E2C' },
        hazard_yellow: { deck: '#5E6670', frame: '#D89B1C', trim: '#2E343D', hardware: '#C0CBD6', rubber: '#262A31', led: '#FF9E2C' },
        scifi_gunmetal: { deck: '#454E5B', frame: '#2E3642', trim: '#3B7EA8', hardware: '#AEB9C7', rubber: '#20252C', led: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const ledHex = resolveHex(accentColor, pal.led);

    const toeZ = 0.88;
    const topZ = -0.84;
    const toeY = 0.055;
    const slopeRun = toeZ - topZ;
    const slopeRise = rampHeight - toeY;
    const slopeLen = Math.hypot(slopeRun, slopeRise);
    const slopeAngle = Math.atan2(slopeRise, slopeRun);

    const L = strictLayout({
        rampW: 2.0,
        rampD: 2.0,
        rampH: rampHeight,
        stringerW: 0.09,
        innerW: 1.82,
        deckThick: 0.072,
        toeZ,
        topZ,
        toeY,
        slopeRun,
        slopeRise,
        slopeLen,
        slopeAngle,
        slopeMidZ: (toeZ + topZ) * 0.5,
        slopeMidY: (toeY + rampHeight) * 0.5,
        railH: 0.88,
        rPost: 0.026,
        rRail: 0.020,
        rBolt: 0.016,
        aoMaxY: rampHeight + 0.92
    });

    const matDeck = makeMat('mat_ramp_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.72,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ramp_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.68, metalness: 0.24, hdrMetalness: 0.56,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.aoMaxY], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_ramp_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.20, hdrMetalness: 0.48,
        aoYRange: [0, L.aoMaxY]
    });
    const matHardware = makeMat('mat_ramp_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.aoMaxY]
    });
    const matRubber = makeMat('mat_ramp_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', aoYRange: [0, L.aoMaxY]
    });
    const matLed = makeMat('mat_ramp_led', 'emissive_core', {
        color: ledHex, roughness: 0.14, metalness: 0.08,
        emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
        nightEmissive: ledHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalHazardMat = makeCanvasDecal('decal_ramp_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#E5A91C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23272E';
        const stripeW = 44;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - h, h);
            ctx.lineTo(x - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#181B20';
        ctx.lineWidth = 6;
        ctx.strokeRect(3, 3, w - 6, h - 6);
    }, { width: 512, height: 128, roughness: 0.66, metalness: 0.08, transparent: false });

    const decalSpecMat = makeCanvasDecal('decal_ramp_spec', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5A91C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E5A91C';
        ctx.fillRect(26, 26, w - 52, 46);
        ctx.fillStyle = '#1B1F26';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOAD RAMP · BAY 04', w * 0.5, 50, w - 72);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 42px monospace';
        ctx.fillText('MAX 2.5 TON', w * 0.5, h * 0.58, w - 72);
        ctx.fillStyle = '#9AA6B5';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('2.0M MODULAR DOCK SPEC', w * 0.5, h * 0.80, w - 72);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const lHex = rHex(applied.accentColor, p.led);
        if (matByName.mat_ramp_deck) matByName.mat_ramp_deck.color.set(p.deck);
        if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.frame);
        if (matByName.mat_ramp_trim) matByName.mat_ramp_trim.color.set(p.trim);
        if (matByName.mat_ramp_hardware) matByName.mat_ramp_hardware.color.set(p.hardware);
        if (matByName.mat_ramp_rubber) matByName.mat_ramp_rubber.color.set(p.rubber);
        if (matByName.mat_ramp_led) {
            matByName.mat_ramp_led.color.set(lHex);
            setDayEmissive(matByName.mat_ramp_led, lHex, 0.25);
            setNightEmissive(matByName.mat_ramp_led, lHex, 1.65);
        }
    });

    const evalDeckY = (z) => {
        if (z <= L.topZ) return L.rampH;
        if (z >= L.toeZ) return L.toeY * Math.max(0, (1.0 - z) / (1.0 - L.toeZ));
        const t = (L.toeZ - z) / L.slopeRun;
        return L.toeY + t * L.slopeRise;
    };

    const stringerPts = [
        [1.0, 0.0],
        [L.toeZ, L.toeY + 0.028],
        [L.topZ, L.rampH + 0.024],
        [-1.0, L.rampH + 0.024],
        [-1.0, 0.0]
    ];
    const stringerGeo = makeBeveledExtrude(stringerPts, L.stringerW, 0.0, { axis: 'x', cornerRadius: 0.014, creaseDeg: 32 });
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.056, L.slopeLen - 0.02, 0.010, 1, 2.5));
    const ledStripGeo = makeRoundedBox(0.014, 0.018, L.slopeLen - 0.14, 0.004, 1, 2.2);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`ramp_stringer_${tag}`, stringerGeo, matFrame));
        stringer.position.set(sgn * (L.rampW * 0.5 - L.stringerW * 0.5), 0, 0);
        animGroup.add(stringer);

        const curb = markNamedPart(makeMesh(`ramp_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(sgn * (L.innerW * 0.5 - 0.026), L.slopeMidY + 0.018, L.slopeMidZ);
        curb.rotation.x = L.slopeAngle;
        animGroup.add(curb);

        const ledStrip = markNamedPart(makeMesh(`ramp_led_strip_${tag}`, ledStripGeo, matLed, false));
        ledStrip.position.set(sgn * (L.innerW * 0.5 - 0.052), L.slopeMidY + 0.016, L.slopeMidZ);
        ledStrip.rotation.x = L.slopeAngle;
        animGroup.add(ledStrip);
    }
    stringerGeo.dispose();
    curbGeo.dispose();
    ledStripGeo.dispose();

    const deckGeo = makeRoundedBox(L.innerW + 0.024, L.deckThick, L.slopeLen + 0.04, 0.010, 2, 2.5);
    const deckMesh = markNamedPart(makeMesh('ramp_deck_main', deckGeo, matDeck));
    deckMesh.position.set(0, L.slopeMidY - L.deckThick * 0.5 * Math.cos(L.slopeAngle), L.slopeMidZ - L.deckThick * 0.5 * Math.sin(L.slopeAngle));
    deckMesh.rotation.x = L.slopeAngle;
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const lipPts = [
        [1.0, 0.0],
        [L.toeZ - 0.02, L.toeY + 0.004],
        [L.toeZ - 0.02, 0.0]
    ];
    const lipGeo = makeBeveledExtrude(lipPts, L.innerW + 0.016, 0.0, { axis: 'x', cornerRadius: 0.006, creaseDeg: 35 });
    const entryLip = markNamedPart(makeMesh('ramp_entry_lip', lipGeo, matHardware));
    entryLip.position.set(0, 0, 0);
    animGroup.add(entryLip);
    lipGeo.dispose();

    const thresholdD = 1.0 + L.topZ + 0.02;
    const thresholdGeo = makeRoundedBox(L.innerW + 0.024, 0.088, thresholdD, 0.010, 2, 2.5);
    const upperThreshold = markNamedPart(makeMesh('ramp_upper_threshold', thresholdGeo, matDeck));
    upperThreshold.position.set(0, L.rampH - 0.044, -1.0 + thresholdD * 0.5);
    animGroup.add(upperThreshold);
    thresholdGeo.dispose();

    mountSurfaceDecal('decal_hazard_top', upperThreshold, decalHazardMat, [L.innerW - 0.08, thresholdD - 0.036], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const treadW = L.innerW - 0.14;
    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(treadW, 0.022, 0.042, 0.006, 1, 2.6));
    for (let i = 0; i < treadCount; i++) {
        const u = (i + 0.5) / treadCount;
        const tz = L.toeZ - 0.08 - u * (L.slopeRun - 0.16);
        const ty = evalDeckY(tz);
        const tread = makeMesh(`ramp_tread_${i + 1}`, treadGeo, matHardware);
        tread.position.set(0, ty + 0.005, tz);
        tread.rotation.x = L.slopeAngle;
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const postH = L.rampH - 0.04;
    const rearPostGeo = makeRoundedBox(0.085, postH, 0.085, 0.010, 1, 2.6);
    for (const [tag, px] of [['l', 0.85], ['mid', 0.0], ['r', -0.85]]) {
        const rp = markNamedPart(makeMesh(`rear_support_post_${tag}`, rearPostGeo, matFrame));
        rp.position.set(px, postH * 0.5, -0.92);
        animGroup.add(rp);
    }
    rearPostGeo.dispose();

    const rearCrossBeamGeo = makeRoundedBox(L.innerW + 0.02, 0.08, 0.075, 0.010, 1, 2.6);
    const rearLowerBeam = makeMesh('rear_lower_crossbeam', rearCrossBeamGeo, matFrame);
    rearLowerBeam.position.set(0, 0.08, -0.92);
    const midUnderBeam = makeMesh('mid_under_crossbeam', rearCrossBeamGeo, matFrame);
    midUnderBeam.position.set(0, evalDeckY(-0.18) - 0.11, -0.18);
    animGroup.add(rearLowerBeam, midUnderBeam);
    rearCrossBeamGeo.dispose();

    const bTopY = Math.max(0.24, L.rampH - 0.12);
    const bBotY = 0.10;
    makeStrutBetween('rear_brace_diag_1', [-0.82, bBotY, -0.905], [0.82, bTopY, -0.905], 0.019, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup });
    makeStrutBetween('rear_brace_diag_2', [0.82, bBotY, -0.935], [-0.82, bTopY, -0.935], 0.019, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup });

    const panelH = Math.min(0.42, Math.max(0.26, L.rampH * 0.42));
    const rearPanelGeo = makeRecessedPanel(0.76, panelH, 0.075, 0.045, 0.036, 0.008, { upAxis: '-z' });
    const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
    rearPanel.position.set(0, Math.max(panelH * 0.5 + 0.14, L.rampH * 0.52), -0.952);
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    mountSurfaceDecal('decal_rear_spec', rearPanel, decalSpecMat, [0.62, panelH - 0.10], {
        face: '-z', insideRecess: true, recessDepth: 0.036, surfaceOffset: 0.0045
    });

    const footGeo = makeRoundedBox(0.14, 0.036, 0.18, 0.008, 1, 2.4);
    for (const [tag, fx, fz] of [['fl', 0.89, 0.84], ['fr', -0.89, 0.84], ['rl', 0.89, -0.88], ['rr', -0.89, -0.88]]) {
        const foot = makeMesh(`ramp_base_foot_${tag}`, footGeo, matRubber);
        foot.position.set(fx, 0.018, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const beaconGeo = makeRoundedBox(0.052, 0.042, 0.052, 0.010, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const beacon = markNamedPart(makeMesh(`rear_safety_beacon_${tag}`, beaconGeo, matLed, false));
        beacon.position.set(sgn * 0.945, L.rampH + 0.042, -0.945);
        animGroup.add(beacon);
    }
    beaconGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    const boltPositions = [
        [0.80, L.rampH + 0.006, -0.92], [-0.80, L.rampH + 0.006, -0.92],
        [0.42, L.rampH + 0.006, -0.92], [-0.42, L.rampH + 0.006, -0.92]
    ];
    for (let i = 0; i < boltPositions.length; i++) {
        const b = makeMesh(`ramp_threshold_bolt_${i + 1}`, boltGeo, matHardware);
        b.position.set(boltPositions[i][0], boltPositions[i][1], boltPositions[i][2]);
        animGroup.add(b);
    }
    boltGeo.dispose();

    if (guardRails) {
        const postZs = [0.82, 0.0, -0.82];
        const postGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, L.railH, 8);
        const capGeo = new THREE.SphereGeometry(L.rPost * 1.18, 8, 6);
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.085, 0.092, 0.008, 1, 2.5));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * 0.945;
            const topPts = [];
            const midPts = [];

            for (let i = 0; i < postZs.length; i++) {
                const pz = postZs[i];
                const baseY = evalDeckY(pz) + 0.014;
                const post = markNamedPart(makeMesh(`rail_post_${tag}_${i + 1}`, postGeo, matTrim));
                post.position.set(rx, baseY + L.railH * 0.5 - 0.02, pz);
                animGroup.add(post);

                const cap = makeMesh(`rail_cap_${tag}_${i + 1}`, capGeo, matHardware);
                cap.position.set(rx, baseY + L.railH - 0.02, pz);
                animGroup.add(cap);

                const gusset = makeMesh(`rail_gusset_${tag}_${i + 1}`, gussetGeo, matFrame);
                gusset.position.set(rx, baseY + 0.022, pz);
                animGroup.add(gusset);

                topPts.push([rx, baseY + L.railH - 0.04, pz]);
                midPts.push([rx, baseY + L.railH * 0.50, pz]);
            }

            makeStrutBetween(`rail_top_${tag}`, topPts[0], topPts[2], L.rRail, matHardware, { embed: 0.015, radialSeg: 8, parent: animGroup });
            makeStrutBetween(`rail_mid_${tag}`, midPts[0], midPts[2], L.rRail * 0.85, matTrim, { embed: 0.015, radialSeg: 8, parent: animGroup });
        }
        postGeo.dispose();
        capGeo.dispose();
        gussetGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_platform'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_platform'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_platform'] });
    addSocket('exit_port', animGroup, [0, L.rampH, -1.0], [0, Math.PI, 0], { accepts: ['modular_platform'] });

    addCollider({
        name: 'col_ramp_slope', type: 'box', parentNode: animGroup,
        center: [0, L.slopeMidY - L.deckThick * 0.5, L.slopeMidZ],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.rampW * 0.5, L.deckThick * 0.65, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_rear_block', type: 'box', parentNode: animGroup,
        center: [0, L.rampH * 0.5, -0.90],
        halfExtents: [L.rampW * 0.5, L.rampH * 0.5, 0.10],
        layer: 'architecture'
    });
    if (guardRails) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            addCollider({
                name: `col_ramp_rail_${tag}`, type: 'box', parentNode: animGroup,
                center: [sgn * 0.945, L.slopeMidY + L.railH * 0.5, 0],
                rot: [L.slopeAngle, 0, 0],
                halfExtents: [0.045, L.railH * 0.5, 0.92],
                layer: 'architecture'
            });
        }
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}