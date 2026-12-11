// Asset: orange_stunt_ramp | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Modular 8m arcade stunt launch ramp with curved orange deck, raised chevrons, rear steel truss, optional side rails & overhead boost gantry.
// Static diorama rig with locked 8.0m grid snap, tangent-aligned entry/exit ports, and OBB slope colliders.

export const meta = {
    id: 'orange_stunt_ramp',
    name: 'Orange Stunt Ramp',
    pack: 'racing_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'stunt_launch_ramp', 'tiling_surface'],
    sceneTags: ['ramp', 'stunt', 'orange', 'racing', 'track', 'jump', 'arcade', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tangerine_stunt', options: ['tangerine_stunt', 'cyber_nitro', 'hazard_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampHeight: { type: 'number', group: 'proportion', default: 2.2, min: 1.5, max: 2.9, step: 0.2 },
        chevronCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        hasBoostGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Classic Orange Stunt',
            values: { colorway: 'tangerine_stunt', accentColor: '', rampHeight: 2.2, chevronCount: 4, hasSideRails: true, hasBoostGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Kicker Ramp',
            values: { colorway: 'tangerine_stunt', accentColor: '', rampHeight: 1.5, chevronCount: 2, hasSideRails: false, hasBoostGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'Mega Hazard Launch',
            values: { colorway: 'hazard_steel', accentColor: '', rampHeight: 2.9, chevronCount: 6, hasSideRails: true, hasBoostGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Cyber Nitro Night',
            values: { colorway: 'cyber_nitro', accentColor: '#00E5FF', rampHeight: 2.3, chevronCount: 5, hasSideRails: true, hasBoostGantry: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Guarded Kicker',
            values: { colorway: 'tangerine_stunt', accentColor: '#FFEA00', rampHeight: 2.5, chevronCount: 3, hasSideRails: true, hasBoostGantry: false, nightMode: false }
        }
    },
    relatedAssets: ['racing_boost_straight', 'stunt_landing_ramp', 'racing_banked_curve', 'stunt_loop_section'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tangerine_stunt', 'cyber_nitro', 'hazard_steel'], 'tangerine_stunt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampHeight = clamp(options.rampHeight, 1.5, 2.9, 2.2);
    const chevronCount = clampInt(options.chevronCount, 2, 6, 4);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const hasBoostGantry = options.hasBoostGantry !== undefined ? Boolean(options.hasBoostGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, rampHeight, chevronCount, hasSideRails, hasBoostGantry, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tangerine_stunt: {
            deck: '#FF6B1A', curb: '#2F3640', grip: '#252A32', chevron: '#FFF6E5',
            steel: '#B2BECB', iron: '#343B44', glow: '#FF9E2C', signBg: '#1F242C'
        },
        cyber_nitro: {
            deck: '#E85D1A', curb: '#1E2430', grip: '#191D26', chevron: '#00E5FF',
            steel: '#7B8A9E', iron: '#272E3A', glow: '#00E5FF', signBg: '#141923'
        },
        hazard_steel: {
            deck: '#F27D16', curb: '#3B424D', grip: '#2B3038', chevron: '#FFD43B',
            steel: '#9EAAB8', iron: '#2F353E', glow: '#FF9E2C', signBg: '#232830'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tangerine_stunt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        halfSnap: 4.0,
        deckW: 4.6,
        curbW: 0.44,
        totalW: 5.44,
        deckH: 0.18,
        deckThick: 0.24,
        curbH: 0.16,
        rampH: rampHeight,
        curveStartZ: -3.2,
        rampRun: 7.2,
        deckBevel: 0.018,
        railLiftY: 0.46,
        gantryZ: 2.75,
        gantryClearH: 2.35,
        skidH: 0.16,
        skidW: 0.24
    });

    const evalRampY = (z) => {
        if (z <= L.curveStartZ) return L.deckH;
        const u = Math.max(0, Math.min(1, (z - L.curveStartZ) / L.rampRun));
        return L.deckH + (L.rampH - L.deckH) * Math.pow(u, 1.65);
    };

    const evalRampPitch = (z) => {
        if (z <= L.curveStartZ) return 0;
        const u = Math.max(0.001, Math.min(1, (z - L.curveStartZ) / L.rampRun));
        const dydz = (1.65 * (L.rampH - L.deckH) * Math.pow(u, 0.65)) / L.rampRun;
        return Math.atan(dydz);
    };

    const matDeck = makeMat('mat_ramp_orange', 'primary_surface', {
        color: pal.deck, roughness: 0.44, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCurb = makeMat('mat_ramp_curb', 'secondary_trim', {
        color: pal.curb, roughness: 0.64, metalness: 0.08, weathering: roleProfile.weatheringPreset
    });
    const matGrip = makeMat('mat_ramp_grip', 'stone_mineral', {
        color: pal.grip, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matChevron = makeMat('mat_ramp_chevron', 'secondary_trim', {
        color: pal.chevron, roughness: 0.48, metalness: 0.04
    });
    const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_ramp_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGantrySign = makeCanvasDecal('mat_gantry_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.deck;
        ctx.fillRect(0, 0, w, 16);
        ctx.fillRect(0, h - 16, w, 16);
        for (let i = -2; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? pal.deck : pal.chevron;
            ctx.beginPath();
            ctx.moveTo(i * 40, 16);
            ctx.lineTo(i * 40 + 20, 16);
            ctx.lineTo(i * 40 + 6, 34);
            ctx.lineTo(i * 40 - 14, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STUNT LAUNCH', w * 0.5, h * 0.58, w - 44);
    }, {
        width: 512, height: 160, roughness: 0.38, metalness: 0.08,
        transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matRearCaution = makeCanvasDecal('mat_rear_caution', (ctx, w, h) => {
        ctx.fillStyle = '#222730';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.deck;
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#FF8A1F' : '#1B1F26';
            ctx.fillRect(24 + i * 58, 26, 58, 30);
            ctx.fillRect(24 + i * 58, h - 56, 58, 30);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION // JUMP ZONE', w * 0.5, h * 0.5, w - 64);
    }, { width: 512, height: 224, roughness: 0.52, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tangerine_stunt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ramp_orange) matByName.mat_ramp_orange.color.set(p.deck);
        if (matByName.mat_ramp_curb) matByName.mat_ramp_curb.color.set(p.curb);
        if (matByName.mat_ramp_grip) matByName.mat_ramp_grip.color.set(p.grip);
        if (matByName.mat_ramp_chevron) matByName.mat_ramp_chevron.color.set(p.chevron);
        if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
        if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
        if (matByName.mat_ramp_beacon) {
            matByName.mat_ramp_beacon.color.set(g);
            setDayEmissive(matByName.mat_ramp_beacon, g, 0.30);
            setNightEmissive(matByName.mat_ramp_beacon, g, 1.55);
        }
        if (matByName.mat_gantry_sign) {
            setNightEmissive(matByName.mat_gantry_sign, g, 0.65);
        }
    });

    // 1. Primary Orange Curved Ramp Deck (exact 8.000m Z span including bevels)
    const zMin = -L.halfSnap + L.deckBevel;
    const zMax = L.halfSnap - L.deckBevel;
    const segN = 18;
    const deckPts = [];
    for (let i = 0; i <= segN; i++) {
        const z = zMin + (i / segN) * (zMax - zMin);
        deckPts.push([z, evalRampY(z)]);
    }
    for (let i = segN; i >= 0; i--) {
        const z = zMin + (i / segN) * (zMax - zMin);
        const yBot = Math.max(0.0, evalRampY(z) - L.deckThick);
        deckPts.push([z, yBot]);
    }
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deckPts, L.deckW - L.deckBevel * 2, L.deckBevel, {
        axis: 'x', bevelSegments: 2, creaseDeg: 38
    }));
    const deckMesh = markNamedPart(makeMesh('ramp_orange_deck', deckGeo, matDeck));
    animGroup.add(deckMesh);

    // Flush entry threshold strip at z = -4.000m for seamless 8m track mating
    const entryApron = markNamedPart(makeMesh(
        'ramp_entry_threshold',
        makeRoundedBox(L.deckW - 0.16, L.deckH - 0.012, 0.44, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matGrip
    ));
    entryApron.position.set(0, (L.deckH - 0.012) * 0.5, -L.halfSnap + 0.22);
    animGroup.add(entryApron);

    // Armored metallic launch lip at the jump crest
    const launchPitch = evalRampPitch(L.halfSnap);
    const lipBar = markNamedPart(makeMesh(
        'ramp_launch_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.04, 0.065, 0.22, 0.014, 1, 2.4)),
        matSteel
    ));
    lipBar.position.set(0, L.rampH - 0.032, L.halfSnap - 0.11);
    lipBar.rotation.x = -launchPitch;
    animGroup.add(lipBar);

    // 2. Sculpted Side Curbs + High-Grip Side Runner Strips
    const curbPts = [];
    for (let i = 0; i <= segN; i++) {
        const z = zMin + (i / segN) * (zMax - zMin);
        curbPts.push([z, evalRampY(z) + L.curbH]);
    }
    for (let i = segN; i >= 0; i--) {
        const z = zMin + (i / segN) * (zMax - zMin);
        const yBot = Math.max(0.0, evalRampY(z) - L.deckThick - 0.04);
        curbPts.push([z, yBot]);
    }
    const curbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(curbPts, L.curbW - L.deckBevel * 2, L.deckBevel, {
        axis: 'x', bevelSegments: 2, creaseDeg: 38
    }));

    const treadPts = [];
    for (let i = 0; i <= segN; i++) {
        const z = zMin + 0.12 + (i / segN) * (zMax - zMin - 0.24);
        treadPts.push([z, evalRampY(z) + 0.018]);
    }
    for (let i = segN; i >= 0; i--) {
        const z = zMin + 0.12 + (i / segN) * (zMax - zMin - 0.24);
        treadPts.push([z, evalRampY(z) - 0.016]);
    }
    const treadGeo = makeBeveledExtrude(treadPts, 0.34, 0.008, { axis: 'x', bevelSegments: 1, creaseDeg: 40 });

    const curbCenterX = L.deckW * 0.5 + L.curbW * 0.5 - 0.02;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(`ramp_curb_${tag}`, curbGeo, matCurb));
        curb.position.set(sgn * curbCenterX, 0, 0);
        animGroup.add(curb);

        const tread = makeMesh(`ramp_grip_strip_${tag}`, treadGeo, matGrip);
        tread.position.set(sgn * (L.deckW * 0.5 - 0.34), 0, 0);
        animGroup.add(tread);
    }
    curbGeo.dispose();
    treadGeo.dispose();

    // 3. Raised Solid V-Chevron Launch Markers (height 0.024m >= 0.012m, no polygonOffset)
    const chevPts = [
        [0, 0.42],
        [1.18, -0.18],
        [1.18, -0.44],
        [0, 0.14],
        [-1.18, -0.44],
        [-1.18, -0.18]
    ];
    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevPts, 0.024, 0.004, { bevelSegments: 1, creaseDeg: 42 }));
    const zChevStart = -2.2;
    const zChevEnd = 3.25;
    for (let i = 0; i < chevronCount; i++) {
        const t = chevronCount === 1 ? 0.5 : i / (chevronCount - 1);
        const cz = zChevStart + t * (zChevEnd - zChevStart);
        const cy = evalRampY(cz);
        const pitch = evalRampPitch(cz);
        const chev = makeMesh(`ramp_chevron_${i + 1}`, chevGeo, matChevron);
        chev.position.set(0, cy + 0.010, cz);
        chev.rotation.x = Math.PI * 0.5 - pitch;
        animGroup.add(chev);
    }
    chevGeo.dispose();

    // 4. Heavy Structural Steel Underframe, Skids & Back-3/4 Truss
    const skidLen = 6.95;
    const skidZ = 0.46;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, skidLen, 0.020, 1, 2.5));
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.06, 0.46, 0.012, 1, 2.5));
    const pillarZList = [0.2, 1.95, 3.62];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.deckW * 0.5 - 0.18);
        const skid = markNamedPart(makeMesh(`ramp_base_skid_${tag}`, skidGeo, matIron));
        skid.position.set(sx, L.skidH * 0.5, skidZ);
        animGroup.add(skid);

        for (let pi = 0; pi < pillarZList.length; pi++) {
            const pz = pillarZList[pi];
            const topY = evalRampY(pz) - L.deckThick + 0.06;
            const colH = Math.max(0.24, topY - L.skidH * 0.5);
            const col = makeMesh(
                `ramp_support_pillar_${tag}_${pi + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.20, colH, 0.20, 0.018, 1, 2.5)),
                matSteel
            );
            col.position.set(sx, L.skidH * 0.5 + colH * 0.5, pz);
            animGroup.add(col);

            const pad = makeMesh(`ramp_footpad_${tag}_${pi + 1}`, footPadGeo, matIron);
            pad.position.set(sx, 0.03, pz);
            animGroup.add(pad);
        }

        // Longitudinal diagonal truss braces along each side underframe
        for (let pi = 0; pi < pillarZList.length - 1; pi++) {
            const zA = pillarZList[pi];
            const zB = pillarZList[pi + 1];
            const yTopB = evalRampY(zB) - L.deckThick - 0.04;
            makeStrutBetween(
                `ramp_side_brace_${tag}_${pi + 1}`,
                [sx, L.skidH + 0.04, zA],
                [sx, yTopB, zB],
                0.055, matSteel, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
        }
    }
    skidGeo.dispose();
    footPadGeo.dispose();

    // Rear footer crossbeam, mid crossbeam & X-bracing (detailed back_34 focal engineering)
    const spanX = L.deckW - 0.36;
    const rearZ = 3.62;
    const rearTopY = evalRampY(rearZ) - L.deckThick - 0.04;

    const rearFooter = markNamedPart(makeMesh(
        'ramp_rear_footer',
        bakeConvexEdgeHighlight(makeRoundedBox(spanX + 0.16, 0.16, 0.24, 0.018, 1, 2.5)),
        matIron
    ));
    rearFooter.position.set(0, 0.08, rearZ);
    animGroup.add(rearFooter);

    const rearHeader = markNamedPart(makeMesh(
        'ramp_rear_header',
        bakeConvexEdgeHighlight(makeRoundedBox(spanX + 0.12, 0.20, 0.22, 0.018, 1, 2.5)),
        matSteel
    ));
    rearHeader.position.set(0, rearTopY, rearZ);
    animGroup.add(rearHeader);

    // Center rear vertical stanchion + diagonal X-truss
    const centerPillarH = Math.max(0.3, rearTopY - 0.08);
    const centerPillar = makeMesh(
        'ramp_rear_center_pillar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, centerPillarH, 0.20, 0.018, 1, 2.5)),
        matSteel
    );
    centerPillar.position.set(0, 0.08 + centerPillarH * 0.5, rearZ);
    animGroup.add(centerPillar);

    const halfSpan = spanX * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `ramp_rear_brace_${tag}_a`,
            [sgn * halfSpan, 0.14, rearZ],
            [0, rearTopY - 0.04, rearZ],
            0.052, matIron, { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `ramp_rear_brace_${tag}_b`,
            [0, 0.14, rearZ],
            [sgn * halfSpan, rearTopY - 0.04, rearZ],
            0.052, matIron, { embed: 0.03, radialSeg: 8, parent: animGroup }
        );
    }

    // Rear recessed caution panel with 512px decal
    const rearPanelH = Math.min(0.76, Math.max(0.46, centerPillarH * 0.44));
    const rearPanelY = 0.16 + centerPillarH * 0.52;
    const rearPanel = markNamedPart(makeMesh(
        'ramp_rear_caution_panel',
        makeRecessedPanel(1.96, rearPanelH, 0.18, 0.10, 0.06, 0.012, { upAxis: '+z' }),
        matCurb
    ));
    rearPanel.position.set(0, rearPanelY, rearZ + 0.10);
    animGroup.add(rearPanel);

    mountSurfaceDecal('ramp_rear_caution_decal', rearPanel, matRearCaution, [1.68, rearPanelH - 0.22], {
        face: '+z', insideRecess: true, recessDepth: 0.06, surfaceOffset: 0.0045, parent: animGroup
    });

    // 5. Optional Tubular Side Safety Rails & Launch Beacons (structure knob)
    if (hasSideRails) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, L.railLiftY + 0.08, 0.08, 0.012, 1, 2.5));
        const beaconBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.12, 0.18, 0.018, 1, 2.4));
        const beaconLensGeo = makeRoundedBox(0.10, 0.06, 0.12, 0.012, 1, 2.4);
        const railZSamples = [-3.6, -2.4, -1.2, 0.0, 1.2, 2.4, 3.6];

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * curbCenterX;

            const topPts = [];
            const midPts = [];
            for (const rz of railZSamples) {
                const baseY = evalRampY(rz) + L.curbH;
                topPts.push([rx, baseY + L.railLiftY, rz]);
                midPts.push([rx, baseY + L.railLiftY * 0.54, rz]);

                const post = makeMesh(`ramp_rail_post_${tag}_${rz}`, postGeo, matSteel);
                post.position.set(rx, baseY + L.railLiftY * 0.5 - 0.02, rz);
                animGroup.add(post);
            }

            const topRail = markNamedPart(makeMesh(
                `ramp_guardrail_top_${tag}`,
                makeTaperedTube(topPts, 0.044, 18, 8, { capEnds: true }),
                matDeck
            ));
            animGroup.add(topRail);

            const midRail = makeMesh(
                `ramp_guardrail_mid_${tag}`,
                makeTaperedTube(midPts, 0.030, 18, 8, { capEnds: true }),
                matSteel
            );
            animGroup.add(midRail);

            for (const bz of [-2.8, 0.4, 3.55]) {
                const by = evalRampY(bz) + L.curbH;
                const bp = evalRampPitch(bz);
                const housing = makeMesh(`ramp_beacon_housing_${tag}_${bz}`, beaconBodyGeo, matIron);
                housing.position.set(rx - sgn * 0.10, by + 0.04, bz);
                housing.rotation.x = -bp;
                animGroup.add(housing);

                const lens = makeMesh(`ramp_beacon_lens_${tag}_${bz}`, beaconLensGeo, matGlow, false);
                lens.position.set(rx - sgn * 0.10, by + 0.095, bz);
                lens.rotation.x = -bp;
                animGroup.add(lens);
            }
        }
        postGeo.dispose();
        beaconBodyGeo.dispose();
        beaconLensGeo.dispose();
    }

    // 6. Optional Overhead Stunt Launch Gantry Arch (structure knob)
    if (hasBoostGantry) {
        const gz = L.gantryZ;
        const baseY = evalRampY(gz) + L.curbH - 0.06;
        const headerY = baseY + L.gantryClearH;
        const legX = curbCenterX + 0.04;
        const legH = L.gantryClearH + 0.22;

        const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, legH, 0.28, 0.024, 1, 2.4));
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.18, 0.36, 0.020, 1, 2.4));
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.46, 0.44, 0.022, 1, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const leg = markNamedPart(makeMesh(`gantry_pillar_${tag}`, legGeo, matSteel));
            leg.position.set(sgn * legX, baseY + legH * 0.5 - 0.08, gz);
            animGroup.add(leg);

            const collar = makeMesh(`gantry_base_collar_${tag}`, collarGeo, matIron);
            collar.position.set(sgn * legX, baseY + 0.08, gz);
            animGroup.add(collar);

            const fin = makeMesh(`gantry_winglet_${tag}`, finGeo, matDeck);
            fin.position.set(sgn * (legX - 0.02), headerY + 0.44, gz);
            fin.rotation.z = sgn * -0.18;
            animGroup.add(fin);
        }
        legGeo.dispose();
        collarGeo.dispose();
        finGeo.dispose();

        const headerW = legX * 2 + 0.36;
        const gantryHeader = markNamedPart(makeMesh(
            'gantry_sign_header',
            bakeConvexEdgeHighlight(makeRoundedBox(headerW, 0.72, 0.34, 0.028, 1, 2.4)),
            matCurb
        ));
        gantryHeader.position.set(0, headerY + 0.16, gz);
        animGroup.add(gantryHeader);

        // Dual-sided 512px stunt launch banners (legible from both front_34 & back_34)
        mountSurfaceDecal('gantry_banner_front', gantryHeader, matGantrySign, [headerW - 0.68, 0.54], {
            face: '-z', surfaceOffset: 0.005, parent: animGroup
        });
        mountSurfaceDecal('gantry_banner_back', gantryHeader, matGantrySign, [headerW - 0.68, 0.54], {
            face: '+z', surfaceOffset: 0.005, parent: animGroup
        });

        // Localized launch countdown pods along header underside
        const podGeo = makeRoundedBox(0.32, 0.12, 0.22, 0.018, 1, 2.4);
        const podLensGeo = makeRoundedBox(0.24, 0.06, 0.14, 0.012, 1, 2.4);
        for (const px of [-1.25, 0, 1.25]) {
            const pod = makeMesh(`gantry_light_pod_${px}`, podGeo, matIron);
            pod.position.set(px, headerY - 0.22, gz);
            animGroup.add(pod);

            const podLens = makeMesh(`gantry_light_lens_${px}`, podLensGeo, matGlow, false);
            podLens.position.set(px, headerY - 0.27, gz);
            animGroup.add(podLens);
        }
        podGeo.dispose();
        podLensGeo.dispose();
    }

    // 7. Strongly-Bound Sockets & OBB Slope Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.rampH, L.halfSnap], [-launchPitch, 0, 0], { accepts: ['road_port'] });
    addSocket('launch_fx', animGroup, [0, L.rampH + 0.08, L.halfSnap - 0.14], [-launchPitch, 0, 0], {
        accepts: ['vfx_trail', 'vfx_status']
    });

    const yMidLower = evalRampY(-1.2);
    const pitchLower = evalRampPitch(-1.2);
    const yMidUpper = evalRampY(2.2);
    const pitchUpper = evalRampPitch(2.2);

    addCollider({
        name: 'col_ramp_entry', type: 'box', parentNode: animGroup,
        center: [0, L.deckH * 0.5, -3.5], halfExtents: [L.totalW * 0.5, L.deckH * 0.5, 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_ramp_slope_lower', type: 'box', parentNode: animGroup,
        center: [0, yMidLower - L.deckThick * 0.5, -1.2], rot: [-pitchLower, 0, 0],
        halfExtents: [L.totalW * 0.5, L.deckThick * 0.5, 1.85],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_ramp_slope_upper', type: 'box', parentNode: animGroup,
        center: [0, yMidUpper - L.deckThick * 0.5, 2.2], rot: [-pitchUpper, 0, 0],
        halfExtents: [L.totalW * 0.5, L.deckThick * 0.5, 1.95],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_ramp_underframe', type: 'box', parentNode: animGroup,
        center: [0, (L.rampH - L.deckThick) * 0.45, 2.2],
        halfExtents: [L.deckW * 0.48, Math.max(0.25, (L.rampH - L.deckThick) * 0.45), 1.65],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}