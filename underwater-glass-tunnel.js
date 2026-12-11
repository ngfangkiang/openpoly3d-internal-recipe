// Asset: underwater_glass_tunnel | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m underwater acrylic glass tunnel span with pressure arch ribs, seabed ballast plinth,
// recessed inspection drain, interior safety handrails, valve manifold, and night marine uplighting.

export const meta = {
    id: 'underwater_glass_tunnel',
    name: 'Underwater Glass Tunnel',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'underwater_tunnel', 'glass_vault'],
    sceneTags: ['tunnel', 'underwater', 'glass', 'aquarium', 'bridge', 'modular', 'ocean', 'walkway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_titanium', options: ['ocean_titanium', 'abyssal_brass', 'coral_lab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.7, step: 0.15 },
        ribCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHandrails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ocean Titanium Tunnel',
            values: { colorway: 'ocean_titanium', accentColor: '', archHeight: 3.2, ribCount: 3, hasHandrails: true, nightMode: false }
        },
        compact_min: {
            label: 'Low-Profile Coral Tube',
            values: { colorway: 'coral_lab', accentColor: '', archHeight: 2.8, ribCount: 2, hasHandrails: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Abyssal Vault',
            values: { colorway: 'abyssal_brass', accentColor: '', archHeight: 3.7, ribCount: 4, hasHandrails: true, nightMode: false }
        },
        night_or_state: {
            label: 'Deep-Sea Night Glow',
            values: { colorway: 'ocean_titanium', accentColor: '#00E5FF', archHeight: 3.35, ribCount: 3, hasHandrails: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Brass Aqueduct',
            values: { colorway: 'abyssal_brass', accentColor: '#FF9E2C', archHeight: 3.05, ribCount: 4, hasHandrails: false, nightMode: false }
        }
    },
    relatedAssets: ['underwater_airlock_portal', 'aquarium_viewing_dome', 'deep_sea_observation_pod', 'submerged_pipeline_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_titanium', 'abyssal_brass', 'coral_lab'], 'ocean_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 2.8, 3.7, 3.2);
    const ribCount = clampInt(options.ribCount, 2, 4, 3);
    const hasHandrails = options.hasHandrails !== undefined ? Boolean(options.hasHandrails) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, ribCount, hasHandrails, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ocean_titanium: {
            concrete: '#5E6873', deck: '#323A44', frame: '#485A6E', hardware: '#B8C4D0',
            glass: '#8FD3F4', stripe: '#E4EEF5', glow: '#00E5FF', badgeBg: '#1D2936'
        },
        abyssal_brass: {
            concrete: '#4F5358', deck: '#2D3136', frame: '#36414B', hardware: '#D4A24C',
            glass: '#7CCCE8', stripe: '#E8D5B0', glow: '#FF9E2C', badgeBg: '#241F1A'
        },
        coral_lab: {
            concrete: '#76828C', deck: '#3D4854', frame: '#D8E2EB', hardware: '#4C7A9B',
            glass: '#9EE2FA', stripe: '#FF7E67', glow: '#00E5FF', badgeBg: '#1E3548'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        baseW: 5.2,
        baseH: 0.24,
        walkW: 3.2,
        deckTopY: 0.34,
        curbW: 0.62,
        curbH: 0.32,
        curbTopY: 0.56,
        archBaseY: 0.50,
        archRx: 1.90,
        archRy: archHeight - 0.50,
        vaultApexY: archHeight,
        glassThick: 0.08,
        ribThick: 0.14,
        ribDepth: 0.16,
        portalDepth: 0.24,
        ribCount,
        hasHandrails: hasHandrails ? 1 : 0,
        smooth: roleProfile.smoothness || 2.45
    });

    const matConcrete = makeMat('mat_tun_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matDeck = makeMat('mat_tun_deck', 'primary_surface', {
        color: pal.deck, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_tun_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microTexture: true, microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_tun_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_tun_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.58, metalness: 0.04
    });
    const matGlass = makeMat('mat_tun_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tun_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tun_concrete) matByName.mat_tun_concrete.color.set(p.concrete);
        if (matByName.mat_tun_deck) matByName.mat_tun_deck.color.set(p.deck);
        if (matByName.mat_tun_frame) matByName.mat_tun_frame.color.set(p.frame);
        if (matByName.mat_tun_hardware) matByName.mat_tun_hardware.color.set(p.hardware);
        if (matByName.mat_tun_stripe) matByName.mat_tun_stripe.color.set(p.stripe);
        if (matByName.mat_tun_glass) matByName.mat_tun_glass.color.set(p.glass);
        if (matByName.mat_tun_glow) {
            matByName.mat_tun_glow.color.set(g);
            setDayEmissive(matByName.mat_tun_glow, g, 0.28);
            setNightEmissive(matByName.mat_tun_glow, g, 1.55);
        }
    });

    const buildArchRingPoints = (rxIn, ryIn, rxOut, ryOut, segs) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const ang = (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * rxOut, Math.sin(ang) * ryOut]);
        }
        for (let i = segs; i >= 0; i--) {
            const ang = (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * rxIn, Math.sin(ang) * ryIn]);
        }
        return pts;
    };

    const plinthSlab = markNamedPart(makeMesh(
        'tunnel_seabed_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.snap, 0.025, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matConcrete
    ));
    plinthSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(plinthSlab);

    const walkDeckH = L.deckTopY - L.baseH + 0.02;
    const walkDeck = markNamedPart(makeMesh(
        'tunnel_walkway_deck',
        makeRoundedBox(L.walkW, walkDeckH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matDeck
    ));
    walkDeck.position.set(0, L.deckTopY - walkDeckH * 0.5, 0);
    animGroup.add(walkDeck);

    const treadGeo = makeRoundedBox(2.20, 0.016, 0.22, 0.004, 1, 2.6);
    for (const [ti, tz] of [-2.25, -0.75, 0.75, 2.25].entries()) {
        const tread = makeMesh(`tunnel_deck_tread_${ti + 1}`, treadGeo, matFrame);
        tread.position.set(0, L.deckTopY + 0.008, tz);
        animGroup.add(tread);
    }
    treadGeo.dispose();

    const drainPanel = markNamedPart(makeMesh(
        'tunnel_center_drain',
        makeRecessedPanel(0.46, 0.06, 1.10, 0.045, 0.042, 0.006, { upAxis: '+y' }),
        matHardware
    ));
    drainPanel.position.set(0, L.deckTopY - 0.018, 0);
    animGroup.add(drainPanel);

    const grateBarGeo = makeRoundedBox(0.36, 0.014, 0.036, 0.003, 1, 2.5);
    for (const [gi, gz] of [-0.36, -0.18, 0, 0.18, 0.36].entries()) {
        const gBar = makeMesh(`tunnel_drain_bar_${gi + 1}`, grateBarGeo, matFrame);
        gBar.position.set(0, L.deckTopY + 0.004, gz);
        animGroup.add(gBar);
    }
    grateBarGeo.dispose();

    const skirtPts = [[-0.24, 0], [0.24, 0], [0.12, 0.26], [-0.24, 0.26]];
    const skirtGeoL = makeBeveledExtrude(skirtPts, L.snap - 0.01, 0.004, { axis: 'z', bevelDepth: 0.004, bevelSegments: 1 });
    const skirtGeoR = makeBeveledExtrude([[-0.12, 0.26], [0.24, 0.26], [0.24, 0], [-0.24, 0]], L.snap - 0.01, 0.004, { axis: 'z', bevelDepth: 0.004, bevelSegments: 1 });

    const clampSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.10, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    const curbGeo = makeRoundedBox(L.curbW, L.curbH, L.snap, 0.018, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] });
    const guideStripGeo = makeRoundedBox(0.055, 0.032, L.snap - 0.04, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });
    const safetyLineGeo = makeRoundedBox(0.09, 0.014, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.5, flatAxes: ['z'] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.walkW * 0.5 + L.curbW * 0.5 - 0.02);
        const curb = markNamedPart(makeMesh(`tunnel_curb_${tag}`, curbGeo, matConcrete));
        curb.position.set(curbX, L.curbTopY - L.curbH * 0.5, 0);
        animGroup.add(curb);

        const clampSill = markNamedPart(makeMesh(`tunnel_glass_sill_${tag}`, clampSillGeo, matFrame));
        clampSill.position.set(sgn * L.archRx, L.curbTopY + 0.04, 0);
        animGroup.add(clampSill);

        const skirt = makeMesh(`tunnel_ballast_skirt_${tag}`, sgn > 0 ? skirtGeoL : skirtGeoR, matConcrete);
        skirt.position.set(sgn * (L.baseW * 0.5 - 0.04), L.baseH - 0.02, 0);
        animGroup.add(skirt);

        const guide = makeMesh(`tunnel_walkway_glow_${tag}`, guideStripGeo, matGlow, false);
        guide.position.set(sgn * (L.walkW * 0.5 - 0.04), L.deckTopY + 0.055, 0);
        animGroup.add(guide);

        const safetyLine = makeMesh(`tunnel_safety_line_${tag}`, safetyLineGeo, matStripe);
        safetyLine.position.set(sgn * (L.walkW * 0.5 - 0.24), L.deckTopY + 0.007, 0);
        animGroup.add(safetyLine);
    }
    skirtGeoL.dispose(); skirtGeoR.dispose(); clampSillGeo.dispose(); curbGeo.dispose(); guideStripGeo.dispose(); safetyLineGeo.dispose();

    const glassPts = buildArchRingPoints(
        L.archRx - L.glassThick * 0.5, L.archRy - L.glassThick * 0.5,
        L.archRx + L.glassThick * 0.5, L.archRy + L.glassThick * 0.5,
        16
    );
    const glassVaultGeo = makeBeveledExtrude(glassPts, L.snap - 0.012, 0.004, {
        axis: 'z', bevelDepth: 0.004, bevelSegments: 1, creaseDeg: 55
    });
    const glassVault = markNamedPart(makeMesh('tunnel_acrylic_vault', glassVaultGeo, matGlass, false));
    glassVault.position.set(0, L.archBaseY, 0);
    glassVault.renderOrder = 4;
    animGroup.add(glassVault);
    glassVaultGeo.dispose();

    const portalPts = buildArchRingPoints(
        L.archRx - 0.14, L.archRy - 0.14,
        L.archRx + 0.18, L.archRy + 0.18,
        16
    );
    const portalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(portalPts, L.portalDepth, 0.016, {
        axis: 'z', bevelDepth: 0.016, bevelSegments: 2, creaseDeg: 50
    }));
    const boltGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.06, 6);
    const portalHalfThick = L.portalDepth * 0.5 + 0.016;

    for (const [pi, sz] of [-1, 1].entries()) {
        const pTag = sz > 0 ? 'front' : 'back';
        const pz = sz * (L.halfSnap - portalHalfThick);
        const portal = markNamedPart(makeMesh(`tunnel_portal_arch_${pTag}`, portalGeo, matFrame));
        portal.position.set(0, L.archBaseY, pz);
        animGroup.add(portal);

        for (let bi = 0; bi < 7; bi++) {
            const ang = ((bi + 0.5) / 7) * Math.PI;
            const bx = Math.cos(ang) * (L.archRx + 0.18);
            const by = L.archBaseY + Math.sin(ang) * (L.archRy + 0.18);
            const bolt = makeMesh(`tunnel_portal_bolt_${pTag}_${bi + 1}`, boltGeo, matHardware);
            bolt.position.set(bx, by, pz);
            bolt.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }
    portalGeo.dispose();

    const ribPts = buildArchRingPoints(
        L.archRx - 0.07, L.archRy - 0.07,
        L.archRx + L.ribThick, L.archRy + L.ribThick,
        16
    );
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.ribDepth, 0.014, {
        axis: 'z', bevelDepth: 0.014, bevelSegments: 2, creaseDeg: 50
    }));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.46, 0], [0.46, 0.12], [0.12, 0.68], [0, 0.68]],
        0.14, 0.012, { axis: 'z', bevelDepth: 0.012, bevelSegments: 1 }
    ));
    const lampBarGeo = makeRoundedBox(0.54, 0.045, 0.11, 0.008, 1, 2.5);

    const ribSpanZ = L.snap - 1.5;
    for (let ri = 0; ri < L.ribCount; ri++) {
        const rz = L.ribCount === 1 ? 0 : -ribSpanZ * 0.5 + (ri / (L.ribCount - 1)) * ribSpanZ;
        const rib = markNamedPart(makeMesh(`tunnel_pressure_rib_${ri + 1}`, ribGeo, matFrame));
        rib.position.set(0, L.archBaseY, rz);
        animGroup.add(rib);

        const lamp = makeMesh(`tunnel_overhead_lamp_${ri + 1}`, lampBarGeo, matGlow, false);
        lamp.position.set(0, L.archBaseY + L.archRy - 0.09, rz);
        animGroup.add(lamp);

        for (const sgn of [-1, 1]) {
            const gTag = sgn > 0 ? 'l' : 'r';
            const gusset = makeMesh(`tunnel_rib_gusset_${ri + 1}_${gTag}`, gussetGeo, matHardware);
            gusset.position.set(sgn * (L.archRx + 0.06), L.baseH - 0.02, rz);
            if (sgn < 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);
        }

        for (const angDeg of [35, 90, 145]) {
            const ang = (angDeg * Math.PI) / 180;
            const rBolt = makeMesh(`tunnel_rib_clamp_${ri + 1}_${angDeg}`, boltGeo, matHardware);
            rBolt.position.set(Math.cos(ang) * (L.archRx + L.ribThick), L.archBaseY + Math.sin(ang) * (L.archRy + L.ribThick), rz);
            rBolt.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(rBolt);
        }
    }
    ribGeo.dispose(); gussetGeo.dispose(); lampBarGeo.dispose(); boltGeo.dispose();

    const crownSpine = markNamedPart(makeMesh(
        'tunnel_crown_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.16, L.snap, 0.022, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
        matHardware
    ));
    crownSpine.position.set(0, L.archBaseY + L.archRy + L.ribThick * 0.65, 0);
    animGroup.add(crownSpine);

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }));
    for (const [mi, angDeg] of [42, 138].entries()) {
        const ang = (angDeg * Math.PI) / 180;
        const mul = markNamedPart(makeMesh(`tunnel_side_mullion_${mi === 0 ? 'l' : 'r'}`, mullionGeo, matFrame));
        mul.position.set(Math.cos(ang) * (L.archRx + 0.08), L.archBaseY + Math.sin(ang) * (L.archRy + 0.08), 0);
        mul.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    const floodHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.18, 0.26, 0.024, 1, 2.5));
    const floodLensGeo = new THREE.CylinderGeometry(0.065, 0.075, 0.04, 8);
    for (const sgn of [-1, 1]) {
        const fTag = sgn > 0 ? 'l' : 'r';
        for (const [fi, fz] of [-1.55, 1.55].entries()) {
            const pod = makeMesh(`tunnel_floodlight_${fTag}_${fi + 1}`, floodHousingGeo, matFrame);
            pod.position.set(sgn * (L.baseW * 0.5 - 0.16), L.baseH + 0.11, fz);
            pod.rotation.z = sgn * 0.38;
            animGroup.add(pod);

            const lens = makeMesh(`tunnel_flood_lens_${fTag}_${fi + 1}`, floodLensGeo, matGlow, false);
            lens.position.set(sgn * (L.baseW * 0.5 - 0.21), L.baseH + 0.20, fz);
            lens.rotation.z = sgn * 0.38;
            animGroup.add(lens);
        }
    }
    floodHousingGeo.dispose(); floodLensGeo.dispose();

    const valveBox = markNamedPart(makeMesh(
        'tunnel_valve_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.44, 0.54, 0.028, 1, 2.5)),
        matFrame
    ));
    valveBox.position.set(-(L.baseW * 0.5 - 0.22), L.baseH + 0.30, 0.55);
    animGroup.add(valveBox);

    const wheelRimGeo = new THREE.TorusGeometry(0.11, 0.022, 6, 12);
    const valveWheel = markNamedPart(makeMesh('tunnel_pressure_wheel', wheelRimGeo, matHardware));
    valveWheel.position.set(-(L.baseW * 0.5 + 0.01), L.baseH + 0.34, 0.55);
    valveWheel.rotation.y = Math.PI * 0.5;
    animGroup.add(valveWheel);
    wheelRimGeo.dispose();

    const gaugeCapGeo = new THREE.CylinderGeometry(0.085, 0.095, 0.05, 12);
    const gaugeCap = makeMesh('tunnel_pressure_gauge', gaugeCapGeo, matHardware);
    gaugeCap.position.set(-(L.baseW * 0.5 - 0.22), L.baseH + 0.54, 0.55);
    animGroup.add(gaugeCap);
    gaugeCapGeo.dispose();

    const matDial = makeCanvasDecal('mat_tun_pressure_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#202833';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#202833';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('4.2 BAR', w * 0.5, h * 0.78, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
    mountSurfaceDecal('tunnel_gauge_dial', gaugeCap, matDial, [0.15, 0.15], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    makeStrutBetween('tunnel_manifold_pipe_1', [-(L.baseW * 0.5 - 0.16), L.baseH + 0.40, 0.42], [-(L.archRx + 0.02), L.curbTopY + 0.04, 0.42], 0.032, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup });
    makeStrutBetween('tunnel_manifold_pipe_2', [-(L.baseW * 0.5 - 0.16), L.baseH + 0.40, 0.68], [-(L.archRx + 0.02), L.curbTopY + 0.04, 0.68], 0.032, matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup });

    const sonarBase = markNamedPart(makeMesh(
        'tunnel_sonar_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.36, 0.34, 0.025, 1, 2.5)),
        matFrame
    ));
    sonarBase.position.set(L.baseW * 0.5 - 0.20, L.baseH + 0.24, -0.75);
    animGroup.add(sonarBase);

    makeStrutBetween('tunnel_sonar_mast', [L.baseW * 0.5 - 0.20, L.baseH + 0.38, -0.75], [L.baseW * 0.5 - 0.14, L.baseH + 0.96, -0.75], [0.038, 0.026], matHardware, { embed: 0.02, radialSeg: 8, parent: animGroup });
    const sonarBeacon = makeMesh('tunnel_sonar_beacon', new THREE.SphereGeometry(0.085, 10, 8), matGlow, false);
    sonarBeacon.position.set(L.baseW * 0.5 - 0.14, L.baseH + 1.00, -0.75);
    animGroup.add(sonarBeacon);

    const signBacking = markNamedPart(makeMesh(
        'tunnel_sector_plaque_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.24, 0.05, 0.012, 1, 2.5)),
        matFrame
    ));
    signBacking.position.set(L.walkW * 0.5 + L.curbW * 0.44, L.curbTopY + 0.28, L.halfSnap - 0.14);
    animGroup.add(signBacking);

    const matSectorSign = makeCanvasDecal('mat_tun_sector_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 40, 26, h - 80);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SECTOR 04', 86, 114, w - 120);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('DEPTH 42M · GLASS VAULT', 86, 174, w - 120);
    }, {
        width: 512, height: 224, transparent: false, roughness: 0.26, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('tunnel_sector_sign_decal', signBacking, matSectorSign, [0.46, 0.19], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    if (hasHandrails) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.72, 0.055, 0.008, 1, 2.5));
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.055, L.snap, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
        const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.036, L.snap, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));

        for (const sgn of [-1, 1]) {
            const hTag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.walkW * 0.5 - 0.12);
            for (const [hi, hz] of [-2.25, -0.75, 0.75, 2.25].entries()) {
                const post = makeMesh(`tunnel_handrail_post_${hTag}_${hi + 1}`, postGeo, matHardware);
                post.position.set(rx, L.deckTopY + 0.34, hz);
                animGroup.add(post);
            }
            const topRail = markNamedPart(makeMesh(`tunnel_handrail_top_${hTag}`, topRailGeo, matHardware));
            topRail.position.set(rx, L.deckTopY + 0.70, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`tunnel_handrail_mid_${hTag}`, midRailGeo, matFrame);
            midRail.position.set(rx, L.deckTopY + 0.38, 0);
            animGroup.add(midRail);
        }
        postGeo.dispose(); topRailGeo.dispose(); midRailGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('roof_mount', animGroup, [0, L.archBaseY + L.archRy + L.ribThick + 0.12, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_tunnel_deck', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0], halfExtents: [L.baseW * 0.5, L.deckTopY * 0.5, L.halfSnap], layer: 'terrain'
    });
    addCollider({
        name: 'col_tunnel_wall_l', type: 'box', parentNode: animGroup,
        center: [L.archRx + 0.12, L.archBaseY + L.archRy * 0.45, 0], halfExtents: [0.34, L.archRy * 0.48, L.halfSnap], layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_wall_r', type: 'box', parentNode: animGroup,
        center: [-(L.archRx + 0.12), L.archBaseY + L.archRy * 0.45, 0], halfExtents: [0.34, L.archRy * 0.48, L.halfSnap], layer: 'architecture'
    });
    addCollider({
        name: 'col_tunnel_vault_top', type: 'box', parentNode: animGroup,
        center: [0, L.archBaseY + L.archRy + 0.06, 0], halfExtents: [L.archRx * 0.72, 0.22, L.halfSnap], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}