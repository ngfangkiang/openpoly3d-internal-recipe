// Asset: glass_skybridge_tunnel | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6m architectural glass skybridge tunnel with structural arch ribs, recessed expansion joints, and optional solar louver canopy & teak benches.
// Grid-locked 6.000m Z-span with flatAxes:['z'] mating seams, entry_port/exit_port sockets, and localized night emissives.

export const meta = {
    id: 'glass_skybridge_tunnel',
    name: 'Glass Skybridge Tunnel',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'pedestrian_skybridge', 'glass_enclosure'],
    sceneTags: ['skybridge', 'tunnel', 'glass', 'bridge', 'walkway', 'modern', 'modular', 'architectural'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aero_titanium', options: ['aero_titanium', 'obsidian_neon', 'brass_atrium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.9, max: 4.0, step: 0.1 },
        ribCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasSolarCanopy: { type: 'boolean', group: 'structure', default: true },
        hasPlanterBenches: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Aero Titanium Skybridge',
            values: { colorway: 'aero_titanium', accentColor: '', archHeight: 3.4, ribCount: 4, hasSolarCanopy: true, hasPlanterBenches: true, nightMode: false }
        },
        compact_min: {
            label: 'Open Minimal Span',
            values: { colorway: 'aero_titanium', accentColor: '', archHeight: 2.9, ribCount: 3, hasSolarCanopy: false, hasPlanterBenches: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Atrium Vault',
            values: { colorway: 'brass_atrium', accentColor: '', archHeight: 4.0, ribCount: 5, hasSolarCanopy: true, hasPlanterBenches: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Cyber Night',
            values: { colorway: 'obsidian_neon', accentColor: '#00E5FF', archHeight: 3.5, ribCount: 4, hasSolarCanopy: true, hasPlanterBenches: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Bare Ribbed Gallery',
            values: { colorway: 'brass_atrium', accentColor: '#FF9E2C', archHeight: 3.2, ribCount: 5, hasSolarCanopy: false, hasPlanterBenches: true, nightMode: false }
        }
    },
    relatedAssets: ['skybridge_elevator_tower', 'curved_glass_skywalk', 'suspended_cable_footbridge', 'elevated_monorail_viaduct'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aero_titanium', 'obsidian_neon', 'brass_atrium'], 'aero_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.9, 4.0, 3.4);
    const ribCount = clampInt(options.ribCount, 3, 5, 4);
    const hasSolarCanopy = options.hasSolarCanopy !== undefined ? Boolean(options.hasSolarCanopy) : true;
    const hasPlanterBenches = options.hasPlanterBenches !== undefined ? Boolean(options.hasPlanterBenches) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasSolarCanopy, hasPlanterBenches, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aero_titanium: {
            deck: '#B9C0C8',
            girder: '#3A424E',
            frame: '#D5DCE4',
            hardware: '#8E9AA8',
            wood: '#A67244',
            glass: '#8FD3F4',
            glow: '#00E5FF',
            signBg: '#1E2733',
            signFg: '#F4F8FC'
        },
        obsidian_neon: {
            deck: '#2A303A',
            girder: '#1B2028',
            frame: '#3E4756',
            hardware: '#6E7A8C',
            wood: '#5E4230',
            glass: '#6AC8F0',
            glow: '#00E5FF',
            signBg: '#121722',
            signFg: '#E6F8FF'
        },
        brass_atrium: {
            deck: '#CFC5B4',
            girder: '#463F3A',
            frame: '#C79B52',
            hardware: '#D4A24C',
            wood: '#8D5B32',
            glass: '#A4DDF0',
            glow: '#FF9E2C',
            signBg: '#2B241E',
            signFg: '#FFF5E1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aero_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        deckW: 4.6,
        walkW: 3.48,
        curbW: 0.56,
        deckH: 0.34,
        curbH: 0.22,
        archH: archHeight,
        ribW: 0.16,
        ribDepth: 0.22,
        glassThick: 0.036,
        ribCount,
        hasSolarCanopy,
        hasPlanterBenches
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matDeck = makeMat('mat_skybridge_deck', 'stone_mineral', {
        color: pal.deck, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matGirder = makeMat('mat_skybridge_girder', 'secondary_trim', {
        color: pal.girder, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68, microTexture: true, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_skybridge_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
    });
    const matHardware = makeMat('mat_skybridge_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_skybridge_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matGlass = makeMat('mat_skybridge_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        side: THREE.FrontSide,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_skybridge_led', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_skybridge_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.fillRect(26, 30, 14, h - 60);
        ctx.fillStyle = pal.signFg;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SKYBRIDGE 04', 58, h * 0.40, w - 120);
        ctx.fillStyle = glowHex;
        ctx.font = '600 30px sans-serif';
        ctx.fillText('CONCOURSE B  >>  NORTH TOWER', 58, h * 0.72, w - 120);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        roughness: 0.34,
        metalness: 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matFloorDecal = makeCanvasDecal('mat_skybridge_floor_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.68)';
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (const cy of [h * 0.28, h * 0.56, h * 0.82]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.26, cy + 44);
            ctx.lineTo(w * 0.50, cy - 36);
            ctx.lineTo(w * 0.74, cy + 44);
            ctx.stroke();
        }
    }, {
        width: 256,
        height: 512,
        transparent: true,
        roughness: 0.72,
        metalness: 0.02,
        polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aero_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skybridge_deck) matByName.mat_skybridge_deck.color.set(p.deck);
        if (matByName.mat_skybridge_girder) matByName.mat_skybridge_girder.color.set(p.girder);
        if (matByName.mat_skybridge_frame) matByName.mat_skybridge_frame.color.set(p.frame);
        if (matByName.mat_skybridge_hardware) matByName.mat_skybridge_hardware.color.set(p.hardware);
        if (matByName.mat_skybridge_wood) matByName.mat_skybridge_wood.color.set(p.wood);
        if (matByName.mat_skybridge_glass) matByName.mat_skybridge_glass.color.set(p.glass);
        if (matByName.mat_skybridge_led) {
            matByName.mat_skybridge_led.color.set(g);
            setDayEmissive(matByName.mat_skybridge_led, g, 0.22);
            setNightEmissive(matByName.mat_skybridge_led, g, 1.45);
        }
        if (matByName.mat_skybridge_sign_decal) {
            setDayEmissive(matByName.mat_skybridge_sign_decal, g, 0.16);
            setNightEmissive(matByName.mat_skybridge_sign_decal, g, 0.85);
        }
    });

    const halfSnap = L.snap * 0.5;
    const curbTopY = L.deckH + L.curbH;
    const archBaseY = curbTopY - 0.05;
    const rArchInX = L.walkW * 0.5 + 0.04;
    const rArchOutX = rArchInX + L.ribDepth;
    const rArchInY = L.archH - L.curbH + 0.05;
    const rArchOutY = rArchInY + L.ribDepth;

    const buildArchPoly = (rxIn, ryIn, rxOut, ryOut, steps) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const a = (i / steps) * Math.PI;
            pts.push([Math.cos(a) * rxOut, Math.sin(a) * ryOut]);
        }
        for (let i = steps; i >= 0; i--) {
            const a = (i / steps) * Math.PI;
            pts.push([Math.cos(a) * rxIn, Math.sin(a) * ryIn]);
        }
        return pts;
    };

    // 1. Structural Box-Girder Spine & Walkway Deck (strict 6.000m Z-lock with flatAxes:['z'])
    const keelH = L.deckH * 0.52;
    const deckTopH = L.deckH - keelH;
    const keelMesh = markNamedPart(makeMesh(
        'skybridge_keel_girder',
        makeRoundedBox(L.deckW * 0.68, keelH, L.snap, 0.018, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matGirder
    ));
    keelMesh.position.set(0, keelH * 0.5, 0);
    animGroup.add(keelMesh);

    const walkDeck = markNamedPart(makeMesh(
        'skybridge_walkway_deck',
        makeRoundedBox(L.walkW, deckTopH, L.snap, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
        matDeck
    ));
    walkDeck.position.set(0, keelH + deckTopH * 0.5, 0);
    animGroup.add(walkDeck);

    mountSurfaceDecal('skybridge_walkway_chevrons', walkDeck, matFloorDecal, [1.2, 2.8], {
        face: '+y',
        surfaceOffset: 0.0045,
        offsetUV: [0, 0]
    });

    // Recessed expansion joint plates at both portal thresholds
    const expJointGeo = makeRecessedPanel(L.walkW - 0.34, 0.044, 0.24, 0.034, 0.026, 0.005, { upAxis: '+y' });
    for (const [idx, zPos] of [-(halfSnap - 0.16), halfSnap - 0.16].entries()) {
        const expJoint = markNamedPart(makeMesh(`skybridge_expansion_joint_${idx + 1}`, expJointGeo, matHardware));
        expJoint.position.set(0, L.deckH - 0.012, zPos);
        animGroup.add(expJoint);
    }
    expJointGeo.dispose();

    // Raised solid tactile walkway strips (>= 0.014m tall, no polygonOffset)
    const tactileGeo = makeRoundedBox(0.09, 0.015, L.snap - 0.56, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const ledCoveGeo = makeRoundedBox(0.032, 0.038, L.snap - 0.16, 0.006, { segments: 1, smoothness: 2.4, flatAxes: ['z'] });
    const curbMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.walkW * 0.5 + L.curbW * 0.5);
        const curbMeshH = curbTopY - 0.08;
        const curb = markNamedPart(makeMesh(
            `skybridge_curb_${tag}`,
            makeRoundedBox(L.curbW, curbMeshH, L.snap, 0.020, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matGirder
        ));
        curb.position.set(curbX, 0.08 + curbMeshH * 0.5, 0);
        animGroup.add(curb);
        curbMeshes.push(curb);

        // Outer fascia trim strip proud of curb side
        const fascia = makeMesh(
            `skybridge_fascia_${tag}`,
            makeRoundedBox(0.045, 0.14, L.snap, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['z'] }),
            matFrame
        );
        fascia.position.set(sgn * (L.deckW * 0.5 + 0.015), 0.24, 0);
        animGroup.add(fascia);

        // Raised tactile edge guide
        const tactile = makeMesh(`skybridge_tactile_${tag}`, tactileGeo, matHardware);
        tactile.position.set(sgn * (L.walkW * 0.5 - 0.22), L.deckH + 0.0075, 0);
        animGroup.add(tactile);

        // Localized LED cove lighting tucked along inner curb base
        const cove = makeMesh(`skybridge_cove_led_${tag}`, ledCoveGeo, matGlow, false);
        cove.position.set(sgn * (L.walkW * 0.5 - 0.02), L.deckH + 0.065, 0);
        animGroup.add(cove);

        // Under-bridge diagonal stiffening struts connecting keel girder to cantilevered curbs
        for (const [sIdx, sz] of [-2.2, 0, 2.2].entries()) {
            makeStrutBetween(
                `skybridge_under_strut_${tag}_${sIdx + 1}`,
                [sgn * (L.deckW * 0.30), 0.05, sz],
                [sgn * (L.deckW * 0.46), 0.14, sz],
                [0.036, 0.036],
                matHardware,
                { embed: 0.025, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
        }
    }
    tactileGeo.dispose();
    ledCoveGeo.dispose();

    // 2. Sculpted Parabolic Arch Ribs & Segmented Curved Glass Bays
    const archSteps = lodSeg(14, 10);
    const ribPts = buildArchPoly(rArchInX, rArchInY, rArchOutX, rArchOutY, archSteps);
    const stdRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.ribW, 0.014, {
        axis: 'z', bevelSegments: 2, creaseDeg: 34
    }));
    const portalRibW = L.ribW * 1.25;
    const portalRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, portalRibW, 0.016, {
        axis: 'z', bevelSegments: 2, creaseDeg: 34
    }));

    const ribZs = [];
    for (let i = 0; i < L.ribCount; i++) {
        const isPortal = i === 0 || i === L.ribCount - 1;
        const zCenter = isPortal
            ? (i === 0 ? -(halfSnap - portalRibW * 0.5) : (halfSnap - portalRibW * 0.5))
            : -halfSnap + portalRibW * 0.5 + (i / (L.ribCount - 1)) * (L.snap - portalRibW);
        ribZs.push(zCenter);
        const rib = markNamedPart(makeMesh(
            isPortal ? `skybridge_portal_rib_${i === 0 ? 'entry' : 'exit'}` : `skybridge_arch_rib_${i}`,
            isPortal ? portalRibGeo : stdRibGeo,
            matFrame
        ));
        rib.position.set(0, archBaseY, zCenter);
        animGroup.add(rib);
    }
    stdRibGeo.dispose();
    portalRibGeo.dispose();

    // Curved glass glazing bays seated strictly between ribs (zero Z-fighting with ribs or purlins)
    const rGlassInX = rArchInX + 0.068;
    const rGlassOutX = rGlassInX + L.glassThick;
    const rGlassInY = rArchInY + 0.068;
    const rGlassOutY = rGlassInY + L.glassThick;
    const glassPts = buildArchPoly(rGlassInX, rGlassInY, rGlassOutX, rGlassOutY, archSteps);

    for (let i = 0; i < ribZs.length - 1; i++) {
        const zA = ribZs[i];
        const zB = ribZs[i + 1];
        const wA = i === 0 ? portalRibW : L.ribW;
        const wB = i + 1 === ribZs.length - 1 ? portalRibW : L.ribW;
        const bayLen = Math.max(0.2, (zB - wB * 0.5) - (zA + wA * 0.5) + 0.02);
        const bayMidZ = ((zA + wA * 0.5) + (zB - wB * 0.5)) * 0.5;
        const glassGeo = makeBeveledExtrude(glassPts, bayLen, 0.004, { axis: 'z', bevelSegments: 1, creaseDeg: 40 });
        const glassBay = markNamedPart(makeMesh(`skybridge_glass_bay_${i + 1}`, glassGeo, matGlass, false));
        glassBay.position.set(0, archBaseY, bayMidZ);
        animGroup.add(glassBay);
    }

    // Longitudinal exterior purlins connecting all arch ribs flush to z = ±3.0m
    const purlinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.064, L.snap, 0.010, {
        segments: 1, smoothness: smooth, flatAxes: ['z']
    }));
    for (const [pIdx, deg] of [28, 58, 90, 122, 152].entries()) {
        const rad = (deg * Math.PI) / 180;
        const px = Math.cos(rad) * (rArchOutX - 0.032);
        const py = archBaseY + Math.sin(rad) * (rArchOutY - 0.032);
        const purlin = makeMesh(`skybridge_purlin_${pIdx + 1}`, purlinGeo, matHardware);
        purlin.position.set(px, py, 0);
        purlin.rotation.z = rad - Math.PI * 0.5;
        animGroup.add(purlin);
    }
    purlinGeo.dispose();

    // Inner crown LED light spine
    const crownLedY = archBaseY + rArchInY - 0.035;
    const crownHousing = markNamedPart(makeMesh(
        'skybridge_crown_light_bar',
        makeRoundedBox(0.14, 0.042, L.snap - 0.24, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matGirder
    ));
    crownHousing.position.set(0, crownLedY, 0);
    animGroup.add(crownHousing);

    const crownLed = makeMesh(
        'skybridge_crown_led_strip',
        makeRoundedBox(0.072, 0.018, L.snap - 0.30, 0.004, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matGlow,
        false
    );
    crownLed.position.set(0, crownLedY - 0.022, 0);
    animGroup.add(crownLed);

    // 3. Suspended Portal Wayfinding Transoms (Front +Z and Rear -Z polish)
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.42, 0.11, 0.016, 1, smooth));
    for (const [sIdx, sgn] of [[-1, 'entry'], [1, 'exit']].entries()) {
        const zSign = sgn * (halfSnap - 0.42);
        const ySign = archBaseY + rArchInY - 0.56;
        const signBox = markNamedPart(makeMesh(`skybridge_sign_box_${sIdx + 1}`, signBoxGeo, matGirder));
        signBox.position.set(0, ySign, zSign);
        animGroup.add(signBox);

        mountSurfaceDecal(`skybridge_sign_face_${sIdx + 1}`, signBox, matSignDecal, [1.42, 0.34], {
            face: sgn > 0 ? '+z' : '-z',
            surfaceOffset: 0.0045
        });

        for (const hx of [-0.56, 0.56]) {
            const topY = archBaseY + Math.sqrt(Math.max(0.01, 1 - (hx / rArchInX) ** 2)) * rArchInY;
            makeStrutBetween(
                `skybridge_sign_hanger_${sIdx + 1}_${hx > 0 ? 'l' : 'r'}`,
                [hx, ySign + 0.19, zSign],
                [hx, topY + 0.03, zSign],
                [0.018, 0.018],
                matHardware,
                { embed: 0.02, radialSeg: lodSeg(8, 6), parent: animGroup }
            );
        }
    }
    signBoxGeo.dispose();

    // 4. Continuous Brushed-Steel Pedestrian Handrails
    const handrailY = L.deckH + 0.94;
    const handrailGeo = makeRoundedBox(0.048, 0.048, L.snap, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const stanchionGeo = makeRoundedBox(0.036, 0.78, 0.056, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * (L.walkW * 0.5 - 0.08);
        const rail = markNamedPart(makeMesh(`skybridge_handrail_${tag}`, handrailGeo, matHardware));
        rail.position.set(rx, handrailY, 0);
        animGroup.add(rail);

        for (const [k, pz] of [-2.4, -0.8, 0.8, 2.4].entries()) {
            const post = makeMesh(`skybridge_stanchion_${tag}_${k + 1}`, stanchionGeo, matFrame);
            post.position.set(rx + sgn * 0.06, curbTopY + 0.34, pz);
            animGroup.add(post);
            makeStrutBetween(
                `skybridge_rail_bracket_${tag}_${k + 1}`,
                [rx + sgn * 0.05, handrailY - 0.02, pz],
                [rx, handrailY - 0.01, pz],
                [0.016, 0.016],
                matHardware,
                { embed: 0.015, radialSeg: 6, parent: animGroup }
            );
        }
    }
    handrailGeo.dispose();
    stanchionGeo.dispose();

    // 5. Optional Structure A: Rooftop Solar Louver Canopy & External Diagonal X-Bracing
    if (L.hasSolarCanopy) {
        const canopyTopY = archBaseY + rArchOutY + 0.20;
        const spineW = 1.62;
        const railBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.08, L.snap - 0.16, 0.012, {
            segments: 1, smoothness: smooth, flatAxes: ['z']
        }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (spineW * 0.44);
            const railBeam = markNamedPart(makeMesh(`skybridge_canopy_rail_${tag}`, railBeamGeo, matGirder));
            railBeam.position.set(bx, canopyTopY - 0.04, 0);
            animGroup.add(railBeam);

            for (const [rIdx, rz] of ribZs.entries()) {
                const ribSurfaceY = archBaseY + Math.sqrt(Math.max(0.01, 1 - (bx / rArchOutX) ** 2)) * rArchOutY;
                makeStrutBetween(
                    `skybridge_canopy_standoff_${tag}_${rIdx + 1}`,
                    [bx, ribSurfaceY - 0.03, rz],
                    [bx, canopyTopY - 0.02, rz],
                    [0.032, 0.032],
                    matHardware,
                    { embed: 0.02, radialSeg: lodSeg(8, 6), parent: animGroup }
                );
            }
        }
        railBeamGeo.dispose();

        const louverCount = 7;
        const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(spineW, 0.046, 0.42, 0.010, 1, smooth));
        for (let i = 0; i < louverCount; i++) {
            const lz = -halfSnap + 0.56 + (i / (louverCount - 1)) * (L.snap - 1.12);
            const louver = makeMesh(`skybridge_solar_louver_${i + 1}`, louverGeo, matGirder);
            louver.position.set(0, canopyTopY + 0.03, lz);
            louver.rotation.x = 0.18;
            animGroup.add(louver);
        }
        louverGeo.dispose();

        // External tension X-bracing across all rib bays on both flanks
        const degLo = (26 * Math.PI) / 180;
        const degHi = (56 * Math.PI) / 180;
        const xLo = Math.cos(degLo) * (rArchOutX - 0.04);
        const yLo = archBaseY + Math.sin(degLo) * (rArchOutY - 0.04);
        const xHi = Math.cos(degHi) * (rArchOutX - 0.04);
        const yHi = archBaseY + Math.sin(degHi) * (rArchOutY - 0.04);

        for (let i = 0; i < ribZs.length - 1; i++) {
            const zA = ribZs[i];
            const zB = ribZs[i + 1];
            for (const sgn of [-1, 1]) {
                const tag = sgn > 0 ? 'l' : 'r';
                makeStrutBetween(
                    `skybridge_xbrace_a_${tag}_${i + 1}`,
                    [sgn * xLo, yLo, zA],
                    [sgn * xHi, yHi, zB],
                    [0.018, 0.018],
                    matHardware,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
                makeStrutBetween(
                    `skybridge_xbrace_b_${tag}_${i + 1}`,
                    [sgn * xHi, yHi, zA],
                    [sgn * xLo, yLo, zB],
                    [0.018, 0.018],
                    matHardware,
                    { embed: 0.02, radialSeg: 6, parent: animGroup }
                );
            }
        }
    }

    // 6. Optional Structure B: Architectural Teak Benches & Portal Safety Bollards
    if (L.hasPlanterBenches) {
        const benchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.34, 1.72, 0.018, 1, smooth));
        const benchTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.064, 1.76, 0.014, 1, smooth));
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.68, 0.11, 0.028, 1, smooth));
        const bollardRingGeo = makeRoundedBox(0.118, 0.036, 0.118, 0.018, 1, smooth);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.walkW * 0.5 - 0.30);
            const bBase = markNamedPart(makeMesh(`skybridge_bench_base_${tag}`, benchBaseGeo, matGirder));
            bBase.position.set(bx, L.deckH + 0.17, 0);
            animGroup.add(bBase);

            const bTop = markNamedPart(makeMesh(`skybridge_bench_seat_${tag}`, benchTopGeo, matWood));
            bTop.position.set(bx, L.deckH + 0.37, 0);
            animGroup.add(bTop);

            // Entrance & exit safety bollards with recessed glow band
            for (const [bIdx, bz] of [-(halfSnap - 0.52), halfSnap - 0.52].entries()) {
                const bollardX = sgn * (L.walkW * 0.5 - 0.36);
                const bollard = makeMesh(`skybridge_bollard_${tag}_${bIdx + 1}`, bollardGeo, matFrame);
                bollard.position.set(bollardX, L.deckH + 0.34, bz);
                animGroup.add(bollard);

                const bRing = makeMesh(`skybridge_bollard_led_${tag}_${bIdx + 1}`, bollardRingGeo, matGlow, false);
                bRing.position.set(bollardX, L.deckH + 0.58, bz);
                animGroup.add(bRing);
            }
        }
        benchBaseGeo.dispose();
        benchTopGeo.dispose();
        bollardGeo.dispose();
        bollardRingGeo.dispose();
    }

    // 7. Standard Modular Ports & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider([keelMesh, walkDeck, ...curbMeshes], {
        name: 'col_skybridge_deck',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addCollider({
        name: 'col_skybridge_enclosure',
        type: 'box',
        parentNode: animGroup,
        center: [0, archBaseY + rArchOutY * 0.52, 0],
        halfExtents: [rArchOutX, rArchOutY * 0.52, halfSnap],
        layer: 'architecture'
    });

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