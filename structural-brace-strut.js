// Asset: structural_brace_strut | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m Grid-Locked Industrial Structural Brace Strut Bay (X-Cross / K-Chevron / Single-Diag)
// Strict 2.000m mating planes (flatAxes: ['x']), shared aoYRange, turnbuckle tensioners & conduit beacon.

export const meta = {
    id: 'structural_brace_strut',
    name: 'Structural Brace Strut',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_bracing', 'tiling_bay'],
    sceneTags: ['structural', 'brace', 'strut', 'industrial', 'modular', 'steel', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'hazard_yellow', 'oxide_primer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bayHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        braceLayout: { type: 'select', group: 'structure', default: 'x_cross', options: ['x_cross', 'k_chevron', 'single_diag'] },
        hasTensionerAndConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Galvanized X-Brace Bay', values: { colorway: 'galvanized_steel', accentColor: '', bayHeight: 3.0, braceLayout: 'x_cross', hasTensionerAndConduit: true, nightMode: false } },
        compact_min: { label: 'Compact Single Strut', values: { colorway: 'galvanized_steel', accentColor: '', bayHeight: 2.6, braceLayout: 'single_diag', hasTensionerAndConduit: false, nightMode: false } },
        grand_max: { label: 'Tall Hazard X-Brace', values: { colorway: 'hazard_yellow', accentColor: '', bayHeight: 3.4, braceLayout: 'x_cross', hasTensionerAndConduit: true, nightMode: false } },
        night_or_state: { label: 'Night Shift K-Chevron', values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', bayHeight: 3.0, braceLayout: 'k_chevron', hasTensionerAndConduit: true, nightMode: true } },
        alt_silhouette: { label: 'Oxide Primer Chevron', values: { colorway: 'oxide_primer', accentColor: '#00E5FF', bayHeight: 3.2, braceLayout: 'k_chevron', hasTensionerAndConduit: false, nightMode: false } }
    },
    relatedAssets: ['industrial_gantry_beam', 'modular_catwalk_deck', 'steel_column_pier', 'hazard_bulkhead_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_yellow', 'oxide_primer'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bayHeight = clamp(options.bayHeight, 2.6, 3.4, 3.0);
    const braceLayout = pick(options.braceLayout, ['x_cross', 'k_chevron', 'single_diag'], 'x_cross');
    const hasTensionerAndConduit = options.hasTensionerAndConduit !== undefined ? Boolean(options.hasTensionerAndConduit) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, bayHeight, braceLayout, hasTensionerAndConduit, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        galvanized_steel: { primary: '#8F9AA6', frame: '#4C5460', hardware: '#C4CDD6', concrete: '#7A8088', beacon: '#FF9E2C', stripe: '#E8B024' },
        hazard_yellow: { primary: '#D99B26', frame: '#3C424C', hardware: '#B8C4D0', concrete: '#737982', beacon: '#FF5E2C', stripe: '#2A2E35' },
        oxide_primer: { primary: '#9E4B3A', frame: '#484D56', hardware: '#C8A458', concrete: '#7F7B76', beacon: '#00E5FF', stripe: '#F0E4CE' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        bayW: 2.0,
        bayH: bayHeight,
        beamD: 0.32,
        sillH: 0.18,
        headerH: 0.24,
        colW: 0.20,
        colX: 0.90,
        innerHalfW: 0.80,
        clearBotY: 0.18,
        clearTopY: bayHeight - 0.24,
        midY: 0.18 + (bayHeight - 0.42) * 0.5,
        gussetSize: 0.34,
        gussetDepth: 0.056,
        rStrut: braceLayout === 'single_diag' ? 0.064 : 0.052,
        rRod: 0.024,
        rBolt: 0.018,
        rConduit: 0.022,
        rBeacon: 0.044
    });

    const matSteel = makeMat('mat_brace_steel', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.68,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.bayH], weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_brace_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.32, hdrMetalness: 0.62,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.bayH], weathering: roleProfile.weatheringPreset
    });
    const matHardware = makeMat('mat_brace_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matConcrete = makeMat('mat_brace_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.bayH]
    });
    const matGlass = makeMat('mat_brace_glass', 'glass_clear', {
        color: '#BCE6F8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matBeacon = makeMat('mat_brace_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.14, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_brace_header_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252A32';
        ctx.fillRect(10, 14, w - 20, h - 28);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 20, w - 32, h - 40);
        for (let sx = -40; sx < 120; sx += 28) {
            ctx.fillStyle = pal.stripe;
            ctx.beginPath();
            ctx.moveTo(sx, h - 20);
            ctx.lineTo(sx + 14, h - 20);
            ctx.lineTo(sx + 44, 20);
            ctx.lineTo(sx + 30, 20);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#252A32';
        ctx.fillRect(114, 24, w - 134, h - 48);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04 // LOAD 45T', 128, h * 0.40, w - 156);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('STRUCTURAL BRACE · 2.0M', 128, h * 0.70, w - 156);
    }, { width: 512, height: 160, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const b = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_brace_steel) matByName.mat_brace_steel.color.set(p.primary);
        if (matByName.mat_brace_frame) matByName.mat_brace_frame.color.set(p.frame);
        if (matByName.mat_brace_hardware) matByName.mat_brace_hardware.color.set(p.hardware);
        if (matByName.mat_brace_concrete) matByName.mat_brace_concrete.color.set(p.concrete);
        if (matByName.mat_brace_beacon) {
            matByName.mat_brace_beacon.color.set(b);
            setDayEmissive(matByName.mat_brace_beacon, b, 0.30);
            setNightEmissive(matByName.mat_brace_beacon, b, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Frame (Sill, Header, End Columns)
    const sillMesh = markNamedPart(makeMesh(
        'brace_sill_beam',
        makeRoundedBox(L.bayW, L.sillH, L.beamD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matFrame
    ));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const sillCap = makeMesh(
        'brace_sill_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.024, 0.036, L.beamD + 0.044, 0.008, 1, 2.6)),
        matSteel
    );
    sillCap.position.set(0, L.sillH - 0.018, 0);
    animGroup.add(sillCap);

    const headerMesh = markNamedPart(makeMesh(
        'brace_header_beam',
        makeRoundedBox(L.bayW, L.headerH, L.beamD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSteel
    ));
    headerMesh.position.set(0, L.bayH - L.headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const headerCap = makeMesh(
        'brace_header_flange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.024, 0.042, L.beamD + 0.052, 0.009, 1, 2.6)),
        matFrame
    );
    headerCap.position.set(0, L.bayH - 0.021, 0);
    animGroup.add(headerCap);

    const headerUnderFlange = makeMesh(
        'brace_header_underflange',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.024, 0.034, L.beamD + 0.042, 0.008, 1, 2.6)),
        matFrame
    );
    headerUnderFlange.position.set(0, L.clearTopY + 0.017, 0);
    animGroup.add(headerUnderFlange);

    // Top-down stacking & crane lifting lugs (inset from x = ±1.0)
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.075, 0], [0.075, 0], [0.048, 0.068], [-0.048, 0.068]],
        0.044, 0.007, { axis: 'z', cornerRadius: 0.01 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`header_lift_lug_${tag}`, lugGeo, matHardware);
        lug.position.set(sgn * 0.58, L.bayH - 0.008, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Twin End Columns + Inner Recessed Web Channels + Concrete Anchor Plinths
    const colH = L.clearTopY - L.clearBotY;
    const colGeo = makeRoundedBox(L.colW, colH, L.beamD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.14, L.beamD + 0.088, 0.014, 1, 2.5));
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.046, L.beamD + 0.048, 0.008, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.028, 6);
    const colNodes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`brace_column_${tag}`, colGeo, matSteel));
        col.position.set(sgn * L.colX, L.clearBotY + colH * 0.5, 0);
        animGroup.add(col);
        colNodes.push(col);

        const webFace = sgn > 0 ? '-x' : '+x';
        const webPanel = makeMesh(
            `column_web_channel_${tag}`,
            makeRecessedPanel(0.056, colH - 0.18, L.beamD - 0.064, 0.036, 0.032, 0.006, { upAxis: webFace }),
            matFrame
        );
        webPanel.position.set(sgn * (L.innerHalfW + 0.016), L.clearBotY + colH * 0.5, 0);
        animGroup.add(webPanel);

        for (const [ri, ry] of [[1, L.clearBotY + colH * 0.28], [2, L.clearBotY + colH * 0.72]]) {
            const rib = makeMesh(`column_stiffener_${tag}_${ri}`, ribGeo, matFrame);
            rib.position.set(sgn * (L.colX - 0.018), ry, 0);
            animGroup.add(rib);
        }

        const plinth = markNamedPart(makeMesh(`anchor_plinth_${tag}`, plinthGeo, matConcrete));
        plinth.position.set(sgn * 0.82, 0.07, 0);
        animGroup.add(plinth);

        for (const bz of [-1, 1]) {
            for (const bx of [-0.08, 0.08]) {
                const bolt = makeMesh(`anchor_bolt_${tag}_${bz > 0 ? 'f' : 'b'}_${bx > 0 ? '1' : '2'}`, boltGeo, matHardware);
                bolt.position.set(sgn * 0.82 + bx, 0.148, bz * (L.beamD * 0.5 + 0.018));
                animGroup.add(bolt);
            }
        }
    }
    colGeo.dispose();
    plinthGeo.dispose();
    ribGeo.dispose();

    // 2. Corner Gusset Plates & Front/Rear Bolt Clusters
    const gS = L.gussetSize;
    const gC = 0.068;
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [gS, 0], [gS, gC], [gC, gS], [0, gS]],
        L.gussetDepth, 0.008, { axis: 'z', cornerRadius: 0.01 }
    ));
    const cornerConfigs = [
        { tag: 'bl', x: -L.innerHalfW - 0.012, y: L.clearBotY - 0.012, rotZ: 0, bx: 1, by: 1 },
        { tag: 'br', x: L.innerHalfW + 0.012, y: L.clearBotY - 0.012, rotZ: Math.PI * 0.5, bx: -1, by: 1 },
        { tag: 'tr', x: L.innerHalfW + 0.012, y: L.clearTopY + 0.012, rotZ: Math.PI, bx: -1, by: -1 },
        { tag: 'tl', x: -L.innerHalfW - 0.012, y: L.clearTopY + 0.012, rotZ: -Math.PI * 0.5, bx: 1, by: -1 }
    ];
    for (const c of cornerConfigs) {
        const gMesh = markNamedPart(makeMesh(`corner_gusset_${c.tag}`, gussetGeo, matFrame));
        gMesh.position.set(c.x, c.y, 0);
        gMesh.rotation.z = c.rotZ;
        animGroup.add(gMesh);

        for (const zSgn of [-1, 1]) {
            const b1 = makeMesh(`gusset_bolt_${c.tag}_${zSgn > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            b1.rotation.x = Math.PI * 0.5;
            b1.position.set(c.x + c.bx * 0.14, c.y + c.by * 0.14, zSgn * (L.gussetDepth * 0.5 + 0.008));
            animGroup.add(b1);
        }
    }
    gussetGeo.dispose();

    // Helper: Watertight Turnbuckle Tensioner Sleeve aligned along strut segment
    const turnbuckleGeo = makeLatheProfile([
        [0, -0.17], [0.056, -0.17], [0.068, -0.155], [0.068, -0.11],
        [0.082, -0.095], [0.082, 0.095],
        [0.068, 0.11], [0.068, 0.155], [0.056, 0.17], [0, 0.17]
    ], 8);
    const mountTurnbuckle = (name, pA, pB, tFrac) => {
        const px = pA[0] + (pB[0] - pA[0]) * tFrac;
        const py = pA[1] + (pB[1] - pA[1]) * tFrac;
        const pz = pA[2] + (pB[2] - pA[2]) * tFrac;
        const dir = new THREE.Vector3(pB[0] - pA[0], pB[1] - pA[1], pB[2] - pA[2]).normalize();
        const tb = markNamedPart(makeMesh(name, turnbuckleGeo, matHardware));
        tb.position.set(px, py, pz);
        tb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        animGroup.add(tb);
    };

    // 3. Hero Structural Diagonal Struts (Dynamic by braceLayout)
    const botL = [-L.innerHalfW + 0.08, L.clearBotY + 0.08];
    const botR = [L.innerHalfW - 0.08, L.clearBotY + 0.08];
    const topL = [-L.innerHalfW + 0.08, L.clearTopY - 0.08];
    const topR = [L.innerHalfW - 0.08, L.clearTopY - 0.08];

    if (braceLayout === 'x_cross') {
        const pA1 = [botL[0], botL[1], 0.032];
        const pB1 = [topR[0], topR[1], 0.032];
        const pA2 = [botR[0], botR[1], -0.032];
        const pB2 = [topL[0], topL[1], -0.032];

        const strut1 = markNamedPart(makeStrutBetween('diag_strut_fwd', pA1, pB1, L.rStrut, matSteel, { embed: 0.06, radialSeg: 10, parent: animGroup }));
        const strut2 = markNamedPart(makeStrutBetween('diag_strut_aft', pA2, pB2, L.rStrut, matSteel, { embed: 0.06, radialSeg: 10, parent: animGroup }));
        void strut1; void strut2;

        // Central Bolted Splice Hub (cleanly wraps offset X-crossing with zero Z-fighting)
        const hubOctPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            hubOctPts.push([Math.cos(a) * 0.19, Math.sin(a) * 0.19]);
        }
        const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hubOctPts, 0.168, 0.012, { axis: 'z', cornerRadius: 0.014 }));
        const hubMesh = markNamedPart(makeMesh('center_splice_hub', hubGeo, matFrame));
        hubMesh.position.set(0, L.midY, 0);
        animGroup.add(hubMesh);
        hubGeo.dispose();

        for (const zSgn of [-1, 1]) {
            const cap = makeMesh(`hub_center_pin_${zSgn > 0 ? 'f' : 'b'}`, new THREE.CylinderGeometry(0.055, 0.055, 0.026, 8), matHardware);
            cap.rotation.x = Math.PI * 0.5;
            cap.position.set(0, L.midY, zSgn * 0.092);
            animGroup.add(cap);
            for (const [bi, bx, by] of [[1, -0.10, 0.10], [2, 0.10, 0.10], [3, -0.10, -0.10], [4, 0.10, -0.10]]) {
                const hb = makeMesh(`hub_bolt_${zSgn > 0 ? 'f' : 'b'}_${bi}`, boltGeo, matHardware);
                hb.rotation.x = Math.PI * 0.5;
                hb.position.set(bx, L.midY + by, zSgn * 0.090);
                animGroup.add(hb);
            }
        }

        if (hasTensionerAndConduit) {
            mountTurnbuckle('turnbuckle_fwd_1', pA1, pB1, 0.27);
            mountTurnbuckle('turnbuckle_fwd_2', pA1, pB1, 0.73);
            mountTurnbuckle('turnbuckle_aft_1', pA2, pB2, 0.27);
            mountTurnbuckle('turnbuckle_aft_2', pA2, pB2, 0.73);
        }
    } else if (braceLayout === 'k_chevron') {
        const apex = [0, L.clearTopY - 0.06, 0];
        const pBL = [botL[0], botL[1], 0];
        const pBR = [botR[0], botR[1], 0];

        markNamedPart(makeStrutBetween('chevron_strut_l', pBL, apex, L.rStrut * 1.06, matSteel, { embed: 0.06, radialSeg: 10, parent: animGroup }));
        markNamedPart(makeStrutBetween('chevron_strut_r', pBR, apex, L.rStrut * 1.06, matSteel, { embed: 0.06, radialSeg: 10, parent: animGroup }));

        // Top-Center Apex Gusset Collar
        const apexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.22, 0.08], [0.22, 0.08], [0.14, -0.16], [-0.14, -0.16]],
            0.14, 0.010, { axis: 'z', cornerRadius: 0.012 }
        ));
        const apexHub = markNamedPart(makeMesh('chevron_apex_gusset', apexGeo, matFrame));
        apexHub.position.set(0, L.clearTopY - 0.06, 0);
        animGroup.add(apexHub);
        apexGeo.dispose();

        // Mid-Height Horizontal Compression Tie-Beam (offset in Z slightly or clamped cleanly)
        const tieBeam = markNamedPart(makeMesh(
            'chevron_mid_tiebeam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerHalfW * 2 + 0.04, 0.095, 0.135, 0.010, 1, 2.5)),
            matFrame
        ));
        tieBeam.position.set(0, L.midY - 0.14, 0);
        animGroup.add(tieBeam);

        // Twin Upper Knee Braces
        markNamedPart(makeStrutBetween('knee_brace_l', [-L.innerHalfW + 0.04, L.midY + 0.42, 0], [-0.34, L.clearTopY - 0.04, 0], L.rRod * 1.3, matHardware, { embed: 0.04, radialSeg: 8, parent: animGroup }));
        markNamedPart(makeStrutBetween('knee_brace_r', [L.innerHalfW - 0.04, L.midY + 0.42, 0], [0.34, L.clearTopY - 0.04, 0], L.rRod * 1.3, matHardware, { embed: 0.04, radialSeg: 8, parent: animGroup }));

        if (hasTensionerAndConduit) {
            mountTurnbuckle('turnbuckle_chev_l', pBL, apex, 0.56);
            mountTurnbuckle('turnbuckle_chev_r', pBR, apex, 0.56);
        }
    } else {
        // single_diag: Heavy primary compression strut + secondary parallel tension rod + mid rail
        const pBL = [botL[0], botL[1], 0.016];
        const pTR = [topR[0], topR[1], 0.016];
        const pRodA = [botL[0] + 0.12, botL[1] + 0.22, -0.058];
        const pRodB = [topR[0] - 0.12, topR[1] - 0.22, -0.058];

        markNamedPart(makeStrutBetween('primary_compression_strut', pBL, pTR, L.rStrut, matSteel, { embed: 0.06, radialSeg: 10, parent: animGroup }));
        markNamedPart(makeStrutBetween('secondary_tension_rod', pRodA, pRodB, L.rRod, matHardware, { embed: 0.04, radialSeg: 8, parent: animGroup }));

        const midRail = markNamedPart(makeMesh(
            'single_mid_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerHalfW * 2 + 0.04, 0.088, 0.11, 0.010, 1, 2.5)),
            matFrame
        ));
        midRail.position.set(0, L.midY, -0.04);
        animGroup.add(midRail);

        // Collar clamp at center of single compression strut
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.18, 0.16, 0.012, 1, 2.6));
        const midClamp = markNamedPart(makeMesh('strut_mid_clamp', clampGeo, matFrame));
        midClamp.position.set(0, L.midY, 0.016);
        animGroup.add(midClamp);
        clampGeo.dispose();

        if (hasTensionerAndConduit) {
            mountTurnbuckle('turnbuckle_single_1', pBL, pTR, 0.28);
            mountTurnbuckle('turnbuckle_single_2', pBL, pTR, 0.72);
        }
    }
    turnbuckleGeo.dispose();

    // 4. Tertiary Asymmetric Conduit Pipe, Junction Box & Night Warning Beacon
    if (hasTensionerAndConduit) {
        const conduitPts = [
            [-0.73, L.clearBotY - 0.02, 0.10],
            [-0.73, L.midY, 0.10],
            [-0.73, L.clearTopY - 0.22, 0.10],
            [-0.64, L.clearTopY - 0.12, 0.10],
            [-0.56, L.clearTopY - 0.02, 0.10]
        ];
        const conduitMesh = markNamedPart(makeMesh(
            'side_conduit_pipe',
            makeTaperedTube(conduitPts, L.rConduit, 14, 8, { capEnds: true }),
            matHardware
        ));
        animGroup.add(conduitMesh);

        const clampBracketGeo = makeRoundedBox(0.11, 0.036, 0.068, 0.006, 1, 2.5);
        for (const [ci, cy] of [[1, L.clearBotY + 0.45], [2, L.midY], [3, L.clearTopY - 0.45]]) {
            const cb = makeMesh(`conduit_clamp_${ci}`, clampBracketGeo, matFrame);
            cb.position.set(-0.77, cy, 0.10);
            animGroup.add(cb);
        }
        clampBracketGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'beacon_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.11, 0.11, 0.010, 1, 2.5)),
            matFrame
        ));
        jBox.position.set(-0.56, L.clearTopY - 0.055, 0.11);
        animGroup.add(jBox);

        const beaconCore = markNamedPart(makeMesh(
            'beacon_core',
            new THREE.SphereGeometry(L.rBeacon * 0.72, 10, 8),
            matBeacon,
            false
        ));
        beaconCore.position.set(-0.56, L.clearTopY - 0.135, 0.11);
        animGroup.add(beaconCore);

        const beaconDome = makeMesh(
            'beacon_glass_dome',
            makeLatheProfile([
                [0, -0.055], [L.rBeacon * 0.85, -0.055], [L.rBeacon, -0.02],
                [L.rBeacon, 0.03], [L.rBeacon * 0.65, 0.055], [0, 0.06]
            ], 12),
            matGlass,
            false
        );
        beaconDome.position.set(-0.56, L.clearTopY - 0.14, 0.11);
        animGroup.add(beaconDome);
    }

    // 5. Industrial Load-Rating Stencil Decals (Front & Back Header Faces)
    mountSurfaceDecal('header_stencil_fwd', headerMesh, matHeaderDecal, [0.92, 0.145], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    mountSurfaceDecal('header_stencil_aft', headerMesh, matHeaderDecal, [0.92, 0.145], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    boltGeo.dispose();

    // 6. Modular 2.0m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.bayH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

    addAutoCollider(sillMesh, { name: 'col_sill_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerMesh, { name: 'col_header_top', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colNodes[0], { name: 'col_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(colNodes[1], { name: 'col_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}