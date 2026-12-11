// Asset: spin_cards_showcase | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'spin_cards_showcase',
    name: 'Spin Cards Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'spin_cards'],
    sceneTags: ['ui', 'icon', 'cards', 'spin', 'carousel', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'royal_gold', 'neon_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardThickness: { type: 'number', group: 'proportion', default: 0.055, min: 0.04, max: 0.08, step: 0.01 },
        cardCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Spin Deck', values: { colorway: 'saas_cobalt', accentColor: '', cardThickness: 0.055, cardCount: 4, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim 3-Card Minimal', values: { colorway: 'saas_cobalt', accentColor: '#38BDF8', cardThickness: 0.04, cardCount: 3, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal 5-Card Carousel', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', cardThickness: 0.08, cardCount: 5, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Neon Holo Deck', values: { colorway: 'neon_violet', accentColor: '#00E5FF', cardThickness: 0.06, cardCount: 4, hasOrbitRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Gilded 3-Card Orbital', values: { colorway: 'royal_gold', accentColor: '', cardThickness: 0.07, cardCount: 3, hasOrbitRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['floating_credit_card_ui', 'hologram_badge_showcase', 'modular_dashboard_cube', 'orbital_trophy_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'royal_gold', 'neon_violet'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardThickness = clamp(options.cardThickness, 0.04, 0.08, 0.055);
    const cardCount = clampInt(options.cardCount, 3, 5, 4);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cardThickness, cardCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { card: '#E4ECF5', metal: '#2F6FD6', plinth: '#232832', trim: '#353E4D', glow: '#00E5FF' },
        royal_gold: { card: '#F5ECE0', metal: '#D4A24C', plinth: '#2A231E', trim: '#463A32', glow: '#FF9E2C' },
        neon_violet: { card: '#ECE6F8', metal: '#7C4DFF', plinth: '#1E1B2B', trim: '#342E4B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rOrbitBase = cardCount >= 5 ? 0.43 : (cardCount === 4 ? 0.38 : 0.34);
    const L = strictLayout({
        S,
        cardCount,
        plinthW: 0.78 * S,
        plinthH: 0.13 * S,
        plinthD: 0.78 * S,
        deckH: 0.05 * S,
        stemH: 0.28 * S,
        carouselY: 0.64 * S,
        rOrbit: rOrbitBase * S,
        rRing: (rOrbitBase + 0.21) * S,
        rHub: 0.145 * S,
        cardW: 0.32 * S,
        cardH: 0.44 * S,
        cardD: cardThickness * S
    });

    const matCard = makeMat('mat_spin_card_body', 'primary_surface', {
        color: pal.card, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
    });
    const matMetal = makeMat('mat_spin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_spin_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTrimDark = makeMat('mat_spin_trim_dark', 'secondary_trim', {
        color: pal.trim, roughness: 0.66, metalness: 0.10, microKind: 'panel_lines'
    });
    const matGlow = makeMat('mat_spin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spin_card_body) matByName.mat_spin_card_body.color.set(p.card);
        if (matByName.mat_spin_metal) matByName.mat_spin_metal.color.set(p.metal);
        if (matByName.mat_spin_plinth) matByName.mat_spin_plinth.color.set(p.plinth);
        if (matByName.mat_spin_trim_dark) matByName.mat_spin_trim_dark.color.set(p.trim);
        if (matByName.mat_spin_glow) {
            matByName.mat_spin_glow.color.set(g);
            setDayEmissive(matByName.mat_spin_glow, g, 0.35);
            setNightEmissive(matByName.mat_spin_glow, g, 1.55);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinthBase);

    const plinthDeck = markNamedPart(makeMesh(
        'showcase_plinth_deck',
        makeRoundedBox(L.plinthW * 0.80, L.deckH, L.plinthD * 0.80, 0.022 * S, 2, roleProfile.smoothness),
        matTrimDark
    ));
    plinthDeck.position.set(0, L.plinthH + 0.016 * S + L.deckH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.37), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_spin_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SPIN CARDS', 38, h * 0.42, w - 130);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(38, h * 0.68, w * 0.48, 16);
        ctx2d.fillStyle = '#4B5563';
        ctx2d.fillRect(38 + w * 0.50, h * 0.68, w * 0.24, 16);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVent = makeMesh(
        'showcase_plinth_rear_vent',
        makeRecessedPanel(0.34 * S, 0.08 * S, 0.032 * S, 0.022 * S, 0.018 * S, 0.006 * S),
        matTrimDark
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.5 + 0.016 * S, -(L.plinthD * 0.5 + 0.006 * S));
    animGroup.add(rearVent);

    const deckTopY = L.plinthH + L.deckH + 0.008 * S;
    const stemLen = L.carouselY - deckTopY + 0.02 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.135 * S, 0.03 * S],
        [0.085 * S, 0.07 * S],
        [0.068 * S, stemLen * 0.55],
        [0.095 * S, stemLen - 0.03 * S],
        [0.11 * S, stemLen],
        [0, stemLen]
    ], 18);
    const spindle = markNamedPart(makeMesh('showcase_spindle', spindleGeo, matMetal));
    spindle.position.set(0, deckTopY - 0.012 * S, 0);
    animGroup.add(spindle);

    const collarBot = makeMesh('showcase_collar_bot', makeRoundedBox(0.28 * S, 0.032 * S, 0.28 * S, 0.012 * S, 2, 2.5), matCard);
    collarBot.position.set(0, deckTopY + 0.012 * S, 0);
    animGroup.add(collarBot);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.carouselY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('showcase_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0))), matGlow, false);
    const coreBandGeo = new THREE.TorusGeometry(0.132 * S, 0.014 * S, 8, 20);
    const coreBand = makeMesh('showcase_core_band', coreBandGeo, matMetal);
    coreBand.rotation.x = Math.PI * 0.5;
    coreBandGeo.dispose();
    const capGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.032 * S, 0.045 * S], [0, 0.065 * S]], 12);
    const capTop = makeMesh('showcase_core_cap_top', capGeo, matMetal);
    capTop.position.set(0, 0.125 * S, 0);
    const capBot = makeMesh('showcase_core_cap_bot', capGeo, matMetal);
    capBot.rotation.x = Math.PI;
    capBot.position.set(0, -0.125 * S, 0);
    corePivot.add(coreGem, coreBand, capTop, capBot);

    const ring1Pivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.carouselY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rHub, -0.055 * S],
        [L.rHub + 0.014 * S, -0.025 * S],
        [L.rHub + 0.014 * S, 0.025 * S],
        [L.rHub, 0.055 * S],
        [0, 0.055 * S]
    ], 20);
    const carouselHub = markNamedPart(makeMesh('showcase_carousel_hub', hubGeo, matTrimDark));
    ring1Pivot.add(carouselHub);

    const CARD_THEMES = [
        { code: '01', title: 'ALPHA', glyph: 'diamond', badge: '#00E5FF' },
        { code: '02', title: 'NOVA', glyph: 'star', badge: '#FF9E2C' },
        { code: '03', title: 'PULSE', glyph: 'hex', badge: '#3FB950' },
        { code: '04', title: 'APEX', glyph: 'prism', badge: '#FF3B6B' },
        { code: '05', title: 'ZENITH', glyph: 'ring', badge: '#A855F7' }
    ];

    const cardBodyGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.022 * S, 3, 2.6);
    const cardRecessGeo = makeRecessedPanel(L.cardW * 0.84, L.cardH * 0.82, 0.024 * S, 0.018 * S, 0.014 * S, 0.005 * S);
    const cardScreenGeo = makeRoundedBox(L.cardW * 0.72, L.cardH * 0.70, 0.012 * S, 0.006 * S, 2, 2.5);
    const cardRearGeo = makeRecessedPanel(L.cardW * 0.68, L.cardH * 0.64, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S);
    const cardBarGeo = makeRoundedBox(L.cardW * 0.44, 0.020 * S, 0.016 * S, 0.005 * S, 2, 2.5);

    for (let i = 0; i < L.cardCount; i++) {
        const theta = (i / L.cardCount) * Math.PI * 2;
        const theme = CARD_THEMES[i % CARD_THEMES.length];
        const cardArm = makeGroup(`spin_card_arm_${i + 1}`);
        cardArm.rotation.y = theta;
        ring1Pivot.add(cardArm);

        makeStrutBetween(
            `spin_card_strut_${i + 1}`,
            [0, 0, L.rHub - 0.01 * S],
            [0, 0, L.rOrbit - L.cardD * 0.35],
            [0.022 * S, 0.016 * S],
            matMetal,
            { embed: 0.018 * S, radialSeg: 10, parent: cardArm }
        );

        const cardHolder = makeGroup(`spin_card_holder_${i + 1}`);
        cardHolder.position.set(0, 0.02 * S, L.rOrbit);
        cardHolder.rotation.x = -0.08;
        cardArm.add(cardHolder);

        const cardBody = markNamedPart(makeMesh(`spin_card_body_${i + 1}`, cardBodyGeo, matCard));
        cardHolder.add(cardBody);

        const cardRecess = makeMesh(`spin_card_recess_${i + 1}`, cardRecessGeo, matTrimDark);
        cardRecess.position.set(0, -0.012 * S, L.cardD * 0.5 + 0.003 * S);
        cardHolder.add(cardRecess);

        const screenPlate = makeMesh(`spin_card_screen_${i + 1}`, cardScreenGeo, matPlinth);
        screenPlate.position.set(0, -0.012 * S, L.cardD * 0.5 + 0.004 * S);
        cardHolder.add(screenPlate);

        const cardDecalMat = makeCanvasDecal(`mat_spin_card_face_${i + 1}`, (ctx2d, w, h) => {
            ctx2d.fillStyle = '#121826';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);

            ctx2d.fillStyle = theme.badge;
            ctx2d.fillRect(34, 38, 72, 48);
            ctx2d.fillStyle = '#0F172A';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(theme.code, 70, 62, 64);

            ctx2d.fillStyle = '#E2E8F0';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'right';
            ctx2d.fillText(theme.title, w - 34, 62, w - 160);

            const cx = w * 0.5;
            const cy = h * 0.48;
            ctx2d.strokeStyle = theme.badge;
            ctx2d.fillStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            if (theme.glyph === 'diamond') {
                ctx2d.moveTo(cx, cy - 86);
                ctx2d.lineTo(cx + 76, cy);
                ctx2d.lineTo(cx, cy + 86);
                ctx2d.lineTo(cx - 76, cy);
                ctx2d.closePath();
                ctx2d.fill();
            } else if (theme.glyph === 'hex') {
                for (let k = 0; k < 6; k++) {
                    const a = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
                    const px = cx + Math.cos(a) * 80;
                    const py = cy + Math.sin(a) * 80;
                    if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
                }
                ctx2d.closePath();
                ctx2d.stroke();
            } else if (theme.glyph === 'prism') {
                ctx2d.moveTo(cx, cy - 84);
                ctx2d.lineTo(cx + 82, cy + 68);
                ctx2d.lineTo(cx - 82, cy + 68);
                ctx2d.closePath();
                ctx2d.fill();
            } else if (theme.glyph === 'ring') {
                ctx2d.arc(cx, cy, 74, 0, Math.PI * 2);
                ctx2d.stroke();
                ctx2d.beginPath();
                ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
                ctx2d.fill();
            } else {
                for (let k = 0; k < 8; k++) {
                    const a = (k / 8) * Math.PI * 2 - Math.PI * 0.5;
                    const rr = k % 2 === 0 ? 84 : 38;
                    const px = cx + Math.cos(a) * rr;
                    const py = cy + Math.sin(a) * rr;
                    if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
                }
                ctx2d.closePath();
                ctx2d.fill();
            }

            ctx2d.fillStyle = '#334155';
            ctx2d.fillRect(36, h - 102, w - 72, 18);
            ctx2d.fillStyle = theme.badge;
            ctx2d.fillRect(36, h - 102, (w - 72) * (0.55 + (i % 3) * 0.14), 18);
            ctx2d.fillStyle = '#94A3B8';
            ctx2d.fillRect(36, h - 66, (w - 72) * 0.62, 14);
        }, {
            width: 384, height: 512,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal(`spin_card_decal_${i + 1}`, screenPlate, cardDecalMat, [L.cardW * 0.68, L.cardH * 0.66], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: cardHolder
        });

        const topBar = makeMesh(`spin_card_top_bar_${i + 1}`, cardBarGeo, matGlow, false);
        topBar.position.set(0, L.cardH * 0.42, L.cardD * 0.5 + 0.005 * S);
        cardHolder.add(topBar);

        const rearPlate = makeMesh(`spin_card_rear_${i + 1}`, cardRearGeo, matTrimDark);
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, 0, -(L.cardD * 0.5 + 0.004 * S));
        cardHolder.add(rearPlate);
    }

    cardBodyGeo.dispose();
    cardRecessGeo.dispose();
    cardScreenGeo.dispose();
    cardRearGeo.dispose();
    cardBarGeo.dispose();

    if (hasOrbitRing) {
        const ring2Pivot = markNamedPart(mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.carouselY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [0.34, 0, -0.22] });
        const orbitGeo = new THREE.TorusGeometry(L.rRing, 0.016 * S, 8, 32);
        const orbitMesh = makeMesh('showcase_orbit_ring', orbitGeo, matMetal);
        orbitMesh.rotation.x = Math.PI * 0.5;
        orbitMesh.userData.allowFloat = true;
        ring2Offset.add(orbitMesh);
        orbitGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (const sx of [-1, 1]) {
            const orbNode = makeMesh(`showcase_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            orbNode.position.set(sx * L.rRing, 0, 0);
            orbNode.userData.allowFloat = true;
            ring2Offset.add(orbNode);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.carouselY + L.cardH * 0.5 + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_spin_cards_main', type: 'box', parentNode: animGroup, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}