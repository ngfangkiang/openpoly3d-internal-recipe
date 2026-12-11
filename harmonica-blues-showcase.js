// Asset: harmonica_blues_showcase | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi artisan showcase
// Features: Sculpted arched cover plates, pearwood comb, brass reed plates, 8-12 hole chambers, optional chromatic slide & velvet plinth.

export const meta = {
    id: 'harmonica_blues_showcase',
    name: 'Artisan Blues Harmonica Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument'],
    sceneTags: ['harmonica', 'music', 'instrument', 'blues', 'artisan', 'wood', 'brass', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_chrome', options: ['classic_chrome', 'vintage_brass', 'midnight_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        combWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.92, max: 1.24, step: 0.08 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasChromaticSlide: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Marine Chrome', values: { colorway: 'classic_chrome', accentColor: '', combWidth: 1.08, hasDisplayStand: true, hasChromaticSlide: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket 8-Hole Tabletop', values: { colorway: 'classic_chrome', accentColor: '', combWidth: 0.92, hasDisplayStand: false, hasChromaticSlide: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Vintage Chromatic', values: { colorway: 'vintage_brass', accentColor: '', combWidth: 1.24, hasDisplayStand: true, hasChromaticSlide: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Lounge Stage', values: { colorway: 'midnight_ebony', accentColor: '#FF9E2C', combWidth: 1.08, hasDisplayStand: true, hasChromaticSlide: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solo Brass Chromatic', values: { colorway: 'vintage_brass', accentColor: '#00E5FF', combWidth: 1.16, hasDisplayStand: false, hasChromaticSlide: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['acoustic_guitar_showcase', 'vintage_condenser_mic', 'brass_metronome_showcase', 'vinyl_turntable_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_chrome', 'vintage_brass', 'midnight_ebony'], 'classic_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const combWidth = clamp(options.combWidth, 0.92, 1.24, 1.08);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasChromaticSlide = options.hasChromaticSlide !== undefined ? Boolean(options.hasChromaticSlide) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, combWidth, hasDisplayStand, hasChromaticSlide, nightMode, scale: S });

    const PALETTES = {
        classic_chrome: { cover: '#C8D2DC', brass: '#D4A24C', comb: '#9C6B3F', plinth: '#2A231E', velvet: '#7A232E', glow: '#FF9E2C' },
        vintage_brass: { cover: '#CFA04E', brass: '#E2BA6A', comb: '#6E4726', plinth: '#231D1A', velvet: '#1F4B3C', glow: '#FF9E2C' },
        midnight_ebony: { cover: '#3A414A', brass: '#D4A24C', comb: '#2A272B', plinth: '#1E222A', velvet: '#263963', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const holeCount = combWidth >= 1.18 ? 12 : (combWidth <= 0.96 ? 8 : 10);
    const L = strictLayout({
        S,
        holeCount,
        bodyW: combWidth * S,
        bodyD: 0.34 * S,
        combH: 0.125 * S,
        reedH: 0.018 * S,
        coverH: 0.072 * S,
        plinthW: (combWidth + 0.18) * S,
        plinthH: 0.135 * S,
        plinthD: 0.50 * S,
        cradleH: 0.185 * S,
        harmY: hasDisplayStand ? (0.135 + 0.185 + 0.12) * S : 0.145 * S,
        displayPitch: hasDisplayStand ? -0.32 : 0,
        rScrew: 0.022 * S,
        rPin: 0.008 * S,
        rRod: 0.016 * S,
        rButton: 0.036 * S
    });

    const matCover = makeMat('mat_harm_cover', 'primary_surface', {
        color: pal.cover, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.50
    });
    const matReedBrass = makeMat('mat_harm_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.90
    });
    const matComb = makeMat('mat_harm_comb', 'wood_natural', {
        color: pal.comb, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matPlinth = makeMat('mat_harm_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matVelvet = makeMat('mat_harm_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matInterior = makeMat('mat_harm_interior', 'secondary_trim', {
        color: '#16181D', roughness: 0.90, metalness: 0.02
    });
    const matGlow = makeMat('mat_harm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_harm_cover) matByName.mat_harm_cover.color.set(p.cover);
        if (matByName.mat_harm_brass) matByName.mat_harm_brass.color.set(p.brass);
        if (matByName.mat_harm_comb) matByName.mat_harm_comb.color.set(p.comb);
        if (matByName.mat_harm_plinth) matByName.mat_harm_plinth.color.set(p.plinth);
        if (matByName.mat_harm_velvet) matByName.mat_harm_velvet.color.set(p.velvet);
        if (matByName.mat_harm_glow) {
            matByName.mat_harm_glow.color.set(g);
            setDayEmissive(matByName.mat_harm_glow, g, 0.25);
            setNightEmissive(matByName.mat_harm_glow, g, 1.45);
        }
    });

    const harmPivot = markNamedPart(mountPivotAtLocal('harmonica_pivot', animGroup, [0, L.harmY, 0], {
        role: 'showcase_hero', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
    }));
    const harmOffset = makeOffsetGroup(harmPivot, 'harmonica_offset', { rot: [L.displayPitch, 0, 0], pos: [0, 0, 0] });

    const combMesh = markNamedPart(makeMesh(
        'harmonica_comb_core',
        makeRoundedBox(L.bodyW, L.combH, L.bodyD, 0.018 * S, 3, roleProfile.smoothness),
        matComb
    ));
    harmOffset.add(combMesh);

    const mpW = L.bodyW * 0.90;
    const mpH = L.combH * 0.86;
    const mpRecess = makeMesh(
        'harmonica_mouthpiece_bezel',
        makeRecessedPanel(mpW, mpH, 0.036 * S, 0.016 * S, 0.024 * S, 0.005 * S, { face: '+z' }),
        matReedBrass
    );
    mpRecess.position.set(0, 0, L.bodyD * 0.5 - 0.008 * S);
    harmOffset.add(mpRecess);

    const rearRecess = makeMesh(
        'harmonica_rear_cavity',
        makeRecessedPanel(L.bodyW * 0.86, L.combH * 0.78, 0.036 * S, 0.016 * S, 0.024 * S, 0.005 * S, { face: '-z' }),
        matInterior
    );
    rearRecess.position.set(0, 0, -L.bodyD * 0.5 + 0.008 * S);
    harmOffset.add(rearRecess);

    const innerMpW = mpW - 0.044 * S;
    const cellPitch = innerMpW / L.holeCount;
    const slotW = cellPitch * 0.62;
    const tineW = cellPitch * 0.30;
    const holeGeo = makeRoundedBox(slotW, mpH * 0.60, 0.016 * S, 0.004 * S, 2, 2.3);
    const tineGeo = makeRoundedBox(tineW, mpH * 0.72, 0.022 * S, 0.004 * S, 2, 2.3);
    for (let i = 0; i < L.holeCount; i++) {
        const cx = -innerMpW * 0.5 + cellPitch * (i + 0.5);
        const hole = makeMesh(`harmonica_hole_${i + 1}`, holeGeo, matInterior, false);
        hole.position.set(cx, 0, L.bodyD * 0.5 + 0.002 * S);
        harmOffset.add(hole);
        if (i < L.holeCount - 1) {
            const tx = -innerMpW * 0.5 + cellPitch * (i + 1);
            const tine = makeMesh(`harmonica_tine_${i + 1}`, tineGeo, matComb);
            tine.position.set(tx, 0, L.bodyD * 0.5 + 0.006 * S);
            harmOffset.add(tine);
        }
    }
    holeGeo.dispose();
    tineGeo.dispose();

    const reedY = L.combH * 0.5 + L.reedH * 0.5 - 0.003 * S;
    const reedGeo = makeRoundedBox(L.bodyW * 0.985, L.reedH, L.bodyD * 0.97, 0.005 * S, 2, 2.5);
    const reedTop = markNamedPart(makeMesh('harmonica_reed_plate_top', reedGeo, matReedBrass));
    reedTop.position.set(0, reedY, 0);
    const reedBot = markNamedPart(makeMesh('harmonica_reed_plate_bot', reedGeo, matReedBrass));
    reedBot.position.set(0, -reedY, 0);
    harmOffset.add(reedTop, reedBot);
    reedGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.combH + L.reedH * 2 + 0.008 * S, 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pin = makeMesh(`harmonica_reed_pin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pinGeo, matReedBrass, false);
            pin.position.set(sx * L.bodyW * 0.465, 0, sz * L.bodyD * 0.36);
            harmOffset.add(pin);
        }
    }
    pinGeo.dispose();

    const uBack = -L.bodyD * 0.44;
    const uFront = L.bodyD * 0.41;
    const topCoverPts = [
        [uBack, 0],
        [uBack + 0.012 * S, L.coverH * 0.72],
        [-L.bodyD * 0.24, L.coverH * 0.98],
        [0, L.coverH],
        [L.bodyD * 0.24, L.coverH * 0.86],
        [uFront - 0.020 * S, L.coverH * 0.42],
        [uFront, 0]
    ];
    const botCoverPts = topCoverPts.slice().reverse().map(([u, v]) => [u, -v]);

    const coverBaseY = L.combH * 0.5 + L.reedH - 0.005 * S;
    const coverTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topCoverPts, L.bodyW * 0.92, 0.012 * S, {
        axis: 'x', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.08
    }));
    const coverBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(botCoverPts, L.bodyW * 0.92, 0.012 * S, {
        axis: 'x', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.08
    }));
    const coverTop = markNamedPart(makeMesh('harmonica_cover_top', coverTopGeo, matCover));
    coverTop.position.set(0, coverBaseY, 0);
    const coverBot = markNamedPart(makeMesh('harmonica_cover_bot', coverBotGeo, matCover));
    coverBot.position.set(0, -coverBaseY, 0);
    harmOffset.add(coverTop, coverBot);

    const throatGeo = makeRoundedBox(L.bodyW * 0.84, L.coverH * 0.56, 0.022 * S, 0.006 * S, 2, 2.3);
    for (const sy of [-1, 1]) {
        const throat = makeMesh(`harmonica_rear_throat_${sy > 0 ? 'top' : 'bot'}`, throatGeo, matInterior, false);
        throat.position.set(0, sy * (coverBaseY + L.coverH * 0.36), uBack - 0.003 * S);
        harmOffset.add(throat);
    }
    throatGeo.dispose();

    const sideVentGeoL = makeRecessedPanel(0.024 * S, L.coverH * 0.54, L.bodyD * 0.46, 0.006 * S, 0.012 * S, 0.003 * S, { face: '+x' });
    const sideVentGeoR = makeRecessedPanel(0.024 * S, L.coverH * 0.54, L.bodyD * 0.46, 0.006 * S, 0.012 * S, 0.003 * S, { face: '-x' });
    const tabGeo = makeRoundedBox(0.044 * S, L.combH + L.reedH * 2 + 0.024 * S, L.bodyD * 0.54, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tab = makeMesh(`harmonica_side_tab_${tag}`, tabGeo, matCover);
        tab.position.set(sx * (L.bodyW * 0.462), 0, -0.02 * S);
        harmOffset.add(tab);
        for (const sy of [-1, 1]) {
            const vent = makeMesh(
                `harmonica_side_vent_${tag}_${sy > 0 ? 'top' : 'bot'}`,
                sx > 0 ? sideVentGeoL : sideVentGeoR,
                matInterior
            );
            vent.position.set(sx * (L.bodyW * 0.46 + 0.004 * S), sy * (coverBaseY + L.coverH * 0.36), -0.02 * S);
            harmOffset.add(vent);
        }
    }
    sideVentGeoL.dispose();
    sideVentGeoR.dispose();
    tabGeo.dispose();

    const screwHeadGeo = makeLatheProfile([
        [0, 0], [L.rScrew, 0], [L.rScrew, 0.008 * S], [L.rScrew * 0.82, 0.015 * S], [0, 0.017 * S]
    ], 14);
    const screwSlotGeo = makeRoundedBox(L.rScrew * 1.45, 0.005 * S, 0.005 * S, 0.001 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const sTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 'top' : 'bot'}`;
            const screw = makeMesh(`harmonica_screw_${sTag}`, screwHeadGeo, matReedBrass);
            const screwY = sy * (coverBaseY + L.coverH * 0.72);
            screw.position.set(sx * (L.bodyW * 0.415), screwY, L.bodyD * 0.11);
            if (sy < 0) screw.rotation.x = Math.PI;
            harmOffset.add(screw);
            const slot = makeMesh(`harmonica_screw_slot_${sTag}`, screwSlotGeo, matInterior, false);
            slot.position.set(sx * (L.bodyW * 0.415), screwY + sy * 0.016 * S, L.bodyD * 0.11);
            harmOffset.add(slot);
        }
    }
    screwHeadGeo.dispose();
    screwSlotGeo.dispose();

    const matTopEngrave = makeCanvasDecal('mat_harm_top_engraving', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242830';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(18, 16, w - 36, h - 32);
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(28, 26, w - 56, h - 52);

        ctx2d.fillStyle = '#1E222A';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.fillText('BLUES MASTER', w * 0.5, h * 0.36, w - 100);
        ctx2d.font = 'bold 18px sans-serif';
        ctx2d.fillText(hasChromaticSlide ? 'CHROMATIC  ·  KEY OF C' : 'DIATONIC  ·  KEY OF C', w * 0.5, h * 0.58, w - 120);

        ctx2d.font = 'bold 20px monospace';
        const padX = 54;
        const spanX = w - padX * 2;
        for (let i = 0; i < L.holeCount; i++) {
            const nx = padX + (spanX / L.holeCount) * (i + 0.5);
            ctx2d.fillText(String(i + 1), nx, h * 0.82, spanX / L.holeCount - 4);
        }
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });
    mountSurfaceDecal('harmonica_top_engraving', coverTop, matTopEngrave, [L.bodyW * 0.74, L.bodyD * 0.56], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: harmOffset
    });

    const matBotStamp = makeCanvasDecal('mat_harm_bot_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242830';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#242830';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('HAND-TUNED BRASS REEDS · NO. 1896', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('harmonica_bot_stamp', coverBot, matBotStamp, [L.bodyW * 0.62, L.bodyD * 0.28], {
        face: '-y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: harmOffset
    });

    if (hasChromaticSlide) {
        const slideRail = makeMesh(
            'harmonica_slide_rail',
            makeRoundedBox(L.bodyW * 0.96, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.4),
            matCover
        );
        slideRail.position.set(0, L.combH * 0.34, L.bodyD * 0.5 + 0.015 * S);
        harmOffset.add(slideRail);

        const slideHousing = markNamedPart(makeMesh(
            'harmonica_slide_housing',
            makeRoundedBox(0.056 * S, 0.072 * S, 0.076 * S, 0.012 * S, 2, 2.4),
            matReedBrass
        ));
        slideHousing.position.set(L.bodyW * 0.5 + 0.012 * S, 0, L.bodyD * 0.32);
        harmOffset.add(slideHousing);

        const slidePivot = markNamedPart(mountPivotAtLocal('slide_button_pivot', harmOffset, [L.bodyW * 0.5 + 0.036 * S, 0, L.bodyD * 0.32], {
            role: 'slide_button', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [-0.048 * S, 0] }, defaultOpenRatio: 0
        }));

        const rodGeo = makeLatheProfile([
            [0, 0], [L.rRod, 0], [L.rRod, 0.072 * S], [L.rRod * 1.25, 0.078 * S],
            [L.rButton, 0.088 * S], [L.rButton, 0.112 * S], [L.rButton * 0.88, 0.118 * S], [0, 0.114 * S]
        ], 18);
        const slideBtn = makeMesh('harmonica_slide_button', rodGeo, matCover);
        slideBtn.rotation.z = -Math.PI * 0.5;
        slidePivot.add(slideBtn);

        const slideCollar = makeMesh(
            'harmonica_slide_indicator',
            new THREE.TorusGeometry(L.rRod * 1.28, 0.005 * S, 8, 18),
            matGlow,
            false
        );
        slideCollar.rotation.y = Math.PI * 0.5;
        slideCollar.position.set(0.068 * S, 0, 0);
        slidePivot.add(slideCollar);
    }

    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.5),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinth);

        const velvetPad = makeMesh(
            'showcase_velvet_pad',
            makeRoundedBox(L.plinthW - 0.08 * S, 0.020 * S, L.plinthD - 0.08 * S, 0.008 * S, 2, 2.3),
            matVelvet
        );
        velvetPad.position.set(0, L.plinthH + 0.024 * S, 0);
        animGroup.add(velvetPad);

        const glowStrip = makeMesh(
            'showcase_glow_strip',
            makeRoundedBox(L.plinthW - 0.04 * S, 0.012 * S, L.plinthD - 0.04 * S, 0.005 * S, 2, 2.4),
            matGlow,
            false
        );
        glowStrip.position.set(0, L.plinthH + 0.014 * S, 0);
        animGroup.add(glowStrip);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matReedBrass);
                foot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const collarGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.14 * S, 0.010 * S, 2, 2.4);
        const cradleSaddleGeo = makeRoundedBox(0.064 * S, 0.026 * S, 0.24 * S, 0.009 * S, 2, 2.4);
        const cradleLipGeo = makeRoundedBox(0.060 * S, 0.072 * S, 0.026 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const cTag = sx > 0 ? 'l' : 'r';
            const cx = sx * (L.bodyW * 0.28);
            const baseCollar = makeMesh(`showcase_cradle_base_${cTag}`, collarGeo, matReedBrass);
            baseCollar.position.set(cx, L.plinthH + 0.036 * S, 0);
            animGroup.add(baseCollar);

            makeStrutBetween(
                `showcase_cradle_post_${cTag}`,
                [cx, L.plinthH + 0.024 * S, 0],
                [cx, L.harmY - 0.108 * S, 0.01 * S],
                [0.024 * S, 0.020 * S],
                matReedBrass,
                { embed: 0.015 * S, radialSeg: 12, parent: animGroup }
            );

            const saddle = makeMesh(`showcase_cradle_saddle_${cTag}`, cradleSaddleGeo, matVelvet);
            saddle.position.set(cx, L.harmY - 0.118 * S, 0.015 * S);
            saddle.rotation.x = L.displayPitch;
            animGroup.add(saddle);

            const frontLip = makeMesh(`showcase_cradle_lip_f_${cTag}`, cradleLipGeo, matReedBrass);
            frontLip.position.set(cx, L.harmY - 0.125 * S, 0.135 * S);
            frontLip.rotation.x = L.displayPitch;
            const rearLip = makeMesh(`showcase_cradle_lip_b_${cTag}`, cradleLipGeo, matReedBrass);
            rearLip.position.set(cx, L.harmY - 0.055 * S, -0.105 * S);
            rearLip.rotation.x = L.displayPitch;
            animGroup.add(frontLip, rearLip);
        }
        collarGeo.dispose();
        cradleSaddleGeo.dispose();
        cradleLipGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.42 * S, 0.092 * S, 0.038 * S, 0.010 * S, 2, 2.5),
            matReedBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_harm_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14171E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.fillText('ARTISAN HARMONICA', w * 0.5, h * 0.38, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            const subtitle = hasChromaticSlide ? `${L.holeCount}-HOLE CHROMATIC · KEY C` : `${L.holeCount}-HOLE DIATONIC · KEY C`;
            ctx2d.fillText(subtitle, w * 0.5, h * 0.72, w - 48);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.37 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const labelY = L.harmY + L.combH * 0.5 + L.coverH + 0.16 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_harmonica_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}