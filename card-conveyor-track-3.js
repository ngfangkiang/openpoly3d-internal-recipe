// Asset: card_conveyor_track | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Modular 8m arcade card-sorting conveyor track with cushioned rails, scrolling suit chevrons, and optional optical scanner gantry.

export const meta = {
    id: 'card_conveyor_track',
    name: 'Card Conveyor Track',
    pack: 'casual_minigame_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 8.0,
    placement: { surface: 'floor', clearanceRadius: 4.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_track_8m', 'tiling_surface', 'conveyor_belt'],
    sceneTags: ['track', 'conveyor', 'card', 'arcade', 'minigame', 'modular', 'coaster'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arcade_casino', options: ['arcade_casino', 'neon_cyber', 'candy_party'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        railHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.48, step: 0.04 },
        rollerCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasScannerArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcade Casino Track', values: { colorway: 'arcade_casino', accentColor: '', railHeight: 0.34, rollerCount: 6, hasScannerArch: true, nightMode: false } },
        compact_min: { label: 'Open Low-Rail Belt', values: { colorway: 'arcade_casino', accentColor: '', railHeight: 0.24, rollerCount: 4, hasScannerArch: false, nightMode: false } },
        grand_max: { label: 'Candy Party Gantry', values: { colorway: 'candy_party', accentColor: '', railHeight: 0.48, rollerCount: 8, hasScannerArch: true, nightMode: false } },
        night_or_state: { label: 'Neon Cyber Night Run', values: { colorway: 'neon_cyber', accentColor: '#00E5FF', railHeight: 0.38, rollerCount: 6, hasScannerArch: true, nightMode: true } },
        alt_silhouette: { label: 'Bare Candy Express', values: { colorway: 'candy_party', accentColor: '#FF3B6B', railHeight: 0.40, rollerCount: 8, hasScannerArch: false, nightMode: false } }
    },
    relatedAssets: ['card_sorter_gate', 'jumbo_playing_card_prop', 'arcade_bumper_post', 'conveyor_curve_track'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arcade_casino', 'neon_cyber', 'candy_party'], 'arcade_casino');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const railHeight = clamp(options.railHeight, 0.24, 0.48, 0.34);
    const rollerCount = clampInt(options.rollerCount, 4, 8, 6);
    const hasScannerArch = options.hasScannerArch !== undefined ? Boolean(options.hasScannerArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, railHeight, rollerCount, hasScannerArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arcade_casino: {
            belt: '#23324A', chassis: '#3A414A', bumper: '#C93B4B',
            metal: '#D4A24C', accent: '#FFF6E5', glow: '#FF9E2C',
            signBg: '#1C2536', signText: '#FFF6E5', chevron: '#F2C94C'
        },
        neon_cyber: {
            belt: '#1D222B', chassis: '#2D3440', bumper: '#3A4659',
            metal: '#B8C4D0', accent: '#2F6FD6', glow: '#00E5FF',
            signBg: '#121822', signText: '#00E5FF', chevron: '#00E5FF'
        },
        candy_party: {
            belt: '#2E6F5E', chassis: '#5A4A66', bumper: '#FF758F',
            metal: '#F2C94C', accent: '#FFF6E5', glow: '#FF3B6B',
            signBg: '#3D2645', signText: '#FFF6E5', chevron: '#FFE066'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arcade_casino;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 8.0,
        beltW: 4.56,
        curbW: 0.86,
        totalW: 6.44,
        baseH: 0.20,
        beltH: 0.12,
        beltTopY: 0.31,
        railH: railHeight,
        curbTopY: 0.20 + railHeight,
        archZ: 0.28,
        archClearH: 1.82,
        archBeamH: 0.54,
        archBeamD: 0.68,
        rRoller: 0.11,
        rBolt: 0.028,
        rLens: 0.075,
        smooth: roleProfile.smoothness || 2.5
    });

    const matBelt = makeMat('mat_belt_rubber', 'stone_mineral', {
        color: pal.belt, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', normalScale: 0.45
    });
    const matChassis = makeMat('mat_chassis_base', 'secondary_trim', {
        color: pal.chassis, roughness: 0.72, metalness: 0.06,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matBumper = makeMat('mat_bumper_vinyl', 'primary_surface', {
        color: pal.bumper, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_guide_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matAccent = makeMat('mat_card_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.56, metalness: 0.04
    });
    const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_track_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBeltDecal = makeCanvasDecal('mat_belt_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.chevron;
        ctx.fillStyle = pal.chevron;
        ctx.lineWidth = Math.max(6, w * 0.026);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let row = 0; row < 4; row++) {
            const cy = h * (0.14 + row * 0.24);
            ctx.globalAlpha = 0.86;
            ctx.beginPath();
            ctx.moveTo(w * 0.22, cy - h * 0.055);
            ctx.lineTo(w * 0.50, cy + h * 0.045);
            ctx.lineTo(w * 0.78, cy - h * 0.055);
            ctx.stroke();

            ctx.globalAlpha = 0.36;
            ctx.beginPath();
            ctx.moveTo(w * 0.32, cy - h * 0.095);
            ctx.lineTo(w * 0.50, cy - h * 0.032);
            ctx.lineTo(w * 0.68, cy - h * 0.095);
            ctx.stroke();
        }
        ctx.globalAlpha = 0.78;
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = Math.max(4, w * 0.014);
        ctx.strokeRect(w * 0.06, h * 0.02, w * 0.88, h * 0.96);

        const suits = ['♠', '♥', '♦', '♣'];
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = (i === 1 || i === 2) ? '#FF4D6D' : pal.accent;
            ctx.fillText(suits[i], w * 0.13, h * (0.14 + i * 0.24), w * 0.16);
            ctx.fillText(suits[(i + 2) % 4], w * 0.87, h * (0.14 + i * 0.24), w * 0.16);
        }
    }, {
        width: 512, height: 512, roughness: 0.58, metalness: 0.04,
        polygonOffset: true, transparent: true,
        dayEmissive: pal.chevron, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matBeltDecal, { scrollUV: [0, -0.42] });

    const matArchSign = makeCanvasDecal('mat_arch_sign', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.chevron;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.signText;
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CARD SORT', w * 0.5, h * 0.52, w * 0.64);
        ctx.font = 'bold 48px sans-serif';
        ctx.fillStyle = '#FF4D6D';
        ctx.fillText('♥', w * 0.11, h * 0.52, w * 0.14);
        ctx.fillStyle = pal.chevron;
        ctx.fillText('♠', w * 0.89, h * 0.52, w * 0.14);
    }, {
        width: 512, height: 144, roughness: 0.34, metalness: 0.06,
        transparent: false, polygonOffset: true,
        dayEmissive: pal.signText, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arcade_casino;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_belt_rubber) matByName.mat_belt_rubber.color.set(p.belt);
        if (matByName.mat_chassis_base) matByName.mat_chassis_base.color.set(p.chassis);
        if (matByName.mat_bumper_vinyl) matByName.mat_bumper_vinyl.color.set(p.bumper);
        if (matByName.mat_guide_metal) matByName.mat_guide_metal.color.set(p.metal);
        if (matByName.mat_card_accent) matByName.mat_card_accent.color.set(p.accent);
        if (matByName.mat_track_glow) {
            matByName.mat_track_glow.color.set(g);
            setDayEmissive(matByName.mat_track_glow, g, 0.25);
            setNightEmissive(matByName.mat_track_glow, g, 1.45);
        }
        if (matByName.mat_belt_decal) {
            setDayEmissive(matByName.mat_belt_decal, p.chevron, 0.08);
            setNightEmissive(matByName.mat_belt_decal, g, 0.65);
        }
        if (matByName.mat_arch_sign) {
            setDayEmissive(matByName.mat_arch_sign, p.signText, 0.14);
            setNightEmissive(matByName.mat_arch_sign, g, 0.85);
        }
    });

    const subBase = markNamedPart(makeMesh(
        'track_sub_base',
        makeRoundedBox(L.totalW, L.baseH, L.snap, 0.02, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matChassis
    ));
    subBase.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(subBase);

    const beltMesh = markNamedPart(makeMesh(
        'track_belt_bed',
        makeRoundedBox(L.beltW, L.beltH, L.snap, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matBelt
    ));
    beltMesh.position.set(0, L.beltTopY - L.beltH * 0.5, 0);
    animGroup.add(beltMesh);

    mountSurfaceDecal('belt_chevron_decal', beltMesh, matBeltDecal, [L.beltW * 0.86, L.snap * 0.94], {
        face: '+y', surfaceOffset: 0.0045
    });

    const cleatGeo = makeRoundedBox(L.beltW - 0.34, 0.022, 0.14, 0.006, 1, L.smooth);
    const rollerCylGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, 0.14, lodSeg(8, 6));
    rollerCylGeo.rotateZ(Math.PI * 0.5);
    const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.22, 0.24, 0.015, 1, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.05, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    const stepZ = L.snap / rollerCount;
    for (let i = 0; i < rollerCount; i++) {
        const cz = -L.snap * 0.5 + (i + 0.5) * stepZ;
        const cleat = makeMesh(`belt_cleat_${i + 1}`, cleatGeo, matAccent);
        cleat.position.set(0, L.beltTopY + 0.005, cz);
        animGroup.add(cleat);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const outerX = sgn * (L.beltW * 0.5 + L.curbW + 0.02);
            const bearing = makeMesh(`roller_bearing_${tag}_${i + 1}`, bearingGeo, matChassis);
            bearing.position.set(outerX - sgn * 0.02, L.baseH + 0.10, cz);
            animGroup.add(bearing);

            const cap = makeMesh(`roller_cap_${tag}_${i + 1}`, rollerCylGeo, matMetal);
            cap.position.set(outerX + sgn * 0.05, L.baseH + 0.10, cz);
            animGroup.add(cap);

            const bolt = makeMesh(`roller_bolt_${tag}_${i + 1}`, boltGeo, matBumper);
            bolt.position.set(outerX + sgn * 0.12, L.baseH + 0.10, cz);
            animGroup.add(bolt);
        }
    }
    cleatGeo.dispose();
    rollerCylGeo.dispose();
    bearingGeo.dispose();
    boltGeo.dispose();

    const serviceBayGeo = makeRecessedPanel(0.42, 0.06, 0.72, 0.045, 0.04, 0.008, { upAxis: '+y' });
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.14, 0.22, 0.02, 1, L.smooth));
    const beaconLensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens * 1.08, 0.08, lodSeg(8, 6));
    const curbMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.beltW * 0.5 + L.curbW * 0.5 + 0.02);
        const curbH = L.railH + 0.02;
        const curb = markNamedPart(makeMesh(
            `track_curb_${tag}`,
            makeRoundedBox(L.curbW, curbH, L.snap, 0.024, { segments: 2, smoothness: L.smooth, flatAxes: ['z'] }),
            matBumper
        ));
        curb.position.set(curbX, L.baseH - 0.02 + curbH * 0.5, 0);
        animGroup.add(curb);
        curbMeshes.push(curb);

        const guideRail = markNamedPart(makeMesh(
            `card_guide_rail_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.09, L.snap, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] })),
            matMetal
        ));
        guideRail.position.set(sgn * (L.beltW * 0.5 + 0.12), L.curbTopY + 0.032, 0);
        animGroup.add(guideRail);

        const ledStrip = makeMesh(
            `track_led_strip_${tag}`,
            makeRoundedBox(0.05, 0.036, L.snap - 0.08, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
            matGlow,
            false
        );
        ledStrip.position.set(sgn * (L.beltW * 0.5 + 0.02), L.beltTopY + Math.min(L.railH * 0.48, 0.16), 0);
        animGroup.add(ledStrip);

        const serviceBay = markNamedPart(makeMesh(`track_service_bay_${tag}`, serviceBayGeo, matMetal));
        serviceBay.position.set(curbX + sgn * 0.08, L.curbTopY - 0.012, sgn * 2.15);
        animGroup.add(serviceBay);

        for (const bz of [-3.42, 3.42]) {
            const bBase = makeMesh(`corner_beacon_base_${tag}_${bz > 0 ? 'f' : 'b'}`, beaconBaseGeo, matChassis);
            bBase.position.set(curbX + sgn * 0.10, L.curbTopY + 0.055, bz);
            animGroup.add(bBase);

            const bLens = makeMesh(`corner_beacon_lens_${tag}_${bz > 0 ? 'f' : 'b'}`, beaconLensGeo, matGlow, false);
            bLens.position.set(curbX + sgn * 0.10, L.curbTopY + 0.145, bz);
            animGroup.add(bLens);
        }
    }
    serviceBayGeo.dispose();
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    const ctrlX = -(L.beltW * 0.5 + L.curbW * 0.5 + 0.16);
    const ctrlBox = markNamedPart(makeMesh(
        'track_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.34, 0.58, 0.022, 1, L.smooth)),
        matChassis
    ));
    ctrlBox.position.set(ctrlX, L.curbTopY + 0.14, -1.25);
    animGroup.add(ctrlBox);

    const stopBtn = makeMesh('track_stop_button', new THREE.CylinderGeometry(0.065, 0.072, 0.06, 8), matGlow, false);
    stopBtn.position.set(ctrlX - 0.04, L.curbTopY + 0.32, -1.12);
    animGroup.add(stopBtn);

    const dialKnob = makeMesh('track_speed_dial', new THREE.CylinderGeometry(0.05, 0.055, 0.05, 8), matMetal);
    dialKnob.position.set(ctrlX - 0.04, L.curbTopY + 0.315, -1.36);
    animGroup.add(dialKnob);

    let archBeam = null;
    if (hasScannerArch) {
        const archTopY = L.curbTopY + L.archClearH;
        const pillarH = L.archClearH + 0.12;
        const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.24, 0.74, 0.025, 1, L.smooth));
        const pillarColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, pillarH, 0.50, 0.03, 2, L.smooth));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.beltW * 0.5 + L.curbW * 0.52);

            const pBase = makeMesh(`scanner_pillar_base_${tag}`, pillarBaseGeo, matChassis);
            pBase.position.set(px, L.curbTopY + 0.09, L.archZ);
            animGroup.add(pBase);

            const pCol = markNamedPart(makeMesh(`scanner_pillar_${tag}`, pillarColGeo, matBumper));
            pCol.position.set(px, L.curbTopY + pillarH * 0.5 - 0.02, L.archZ);
            animGroup.add(pCol);

            const strut = makeStrutBetween(
                `scanner_brace_${tag}`,
                [px, L.curbTopY + 0.02, L.archZ - 0.68],
                [px, L.curbTopY + 0.72, L.archZ - 0.18],
                0.055, matMetal, { embed: 0.03, radialSeg: 8, parent: animGroup }
            );
            strut.castShadow = true;
        }
        pillarBaseGeo.dispose();
        pillarColGeo.dispose();

        const archW = L.beltW + L.curbW * 1.44;
        archBeam = markNamedPart(makeMesh(
            'scanner_arch_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(archW, L.archBeamH, L.archBeamD, 0.04, 2, L.smooth)),
            matChassis
        ));
        archBeam.position.set(0, archTopY + L.archBeamH * 0.5 - 0.04, L.archZ);
        animGroup.add(archBeam);

        const capTrim = makeMesh(
            'scanner_arch_cap',
            makeRoundedBox(archW - 0.16, 0.12, L.archBeamD - 0.14, 0.02, 1, L.smooth),
            matBumper
        );
        capTrim.position.set(0, archTopY + L.archBeamH + 0.01, L.archZ);
        animGroup.add(capTrim);

        const underBay = markNamedPart(makeMesh(
            'scanner_optical_bay',
            makeRecessedPanel(L.beltW * 0.78, 0.08, 0.34, 0.05, 0.055, 0.008, { upAxis: '-y' }),
            matMetal
        ));
        underBay.position.set(0, archTopY - 0.02, L.archZ);
        animGroup.add(underBay);

        const laserBar = makeMesh(
            'scanner_laser_strip',
            makeRoundedBox(L.beltW * 0.68, 0.036, 0.07, 0.008, 1, L.smooth),
            matGlow,
            false
        );
        laserBar.position.set(0, archTopY - 0.042, L.archZ);
        animGroup.add(laserBar);

        const scannerGlass = makeMesh(
            'scanner_lens_glass',
            makeRoundedBox(L.beltW * 0.70, 0.022, 0.22, 0.005, 1, L.smooth),
            matGlass,
            false
        );
        scannerGlass.position.set(0, archTopY - 0.062, L.archZ);
        animGroup.add(scannerGlass);

        const finGeo = makeRoundedBox(0.16, 0.08, 0.36, 0.012, 1, L.smooth);
        for (const fx of [-1.45, -1.15, 1.15, 1.45]) {
            const fin = makeMesh(`scanner_roof_fin_${fx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(fx * 10))}`, finGeo, matMetal);
            fin.position.set(fx, archTopY + L.archBeamH + 0.08, L.archZ);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const antMast = makeMesh('scanner_antenna_mast', new THREE.CylinderGeometry(0.026, 0.038, 0.44, 8), matMetal);
        antMast.position.set(archW * 0.38, archTopY + L.archBeamH + 0.24, L.archZ - 0.12);
        animGroup.add(antMast);

        const antTip = makeMesh('scanner_antenna_beacon', new THREE.SphereGeometry(0.062, 8, 6), matGlow, false);
        antTip.position.set(archW * 0.38, archTopY + L.archBeamH + 0.47, L.archZ - 0.12);
        animGroup.add(antTip);

        mountSurfaceDecal('arch_sign_front', archBeam, matArchSign, [L.beltW * 0.68, L.archBeamH * 0.72], {
            face: '+z', surfaceOffset: 0.005
        });
        mountSurfaceDecal('arch_sign_back', archBeam, matArchSign, [L.beltW * 0.68, L.archBeamH * 0.72], {
            face: '-z', surfaceOffset: 0.005
        });
    }

    addSocket('entry_port', animGroup, [0, L.beltTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.beltTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addSocket('tile_center', animGroup, [0, L.beltTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([subBase, beltMesh], { name: 'col_track_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(curbMeshes[0], { name: 'col_curb_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(curbMeshes[1], { name: 'col_curb_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (archBeam) {
        addAutoCollider(archBeam, { name: 'col_scanner_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}