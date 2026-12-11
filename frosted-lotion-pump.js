// Asset: frosted_lotion_pump | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial frosted glass lotion pump dispenser with dual-layer emulsion core, ribbed collar & articulated pump head.
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'frosted_lotion_pump',
    name: 'Frosted Lotion Pump',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.62,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['web3d_showcase', 'cosmetic_dispenser', 'pump_action'],
    sceneTags: ['ecommerce', 'product', 'cosmetic', 'skincare', 'lotion', 'frosted_glass', 'pump_bottle', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'frosted_sage',
            options: ['frosted_sage', 'blush_quartz', 'amber_botanical', 'obsidian_spa']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleSlenderness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasTravelLock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frosted Sage Studio',
            values: { colorway: 'frosted_sage', accentColor: '', bottleSlenderness: 1.0, hasPedestal: true, hasTravelLock: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Counter Bottle',
            values: { colorway: 'blush_quartz', accentColor: '', bottleSlenderness: 0.85, hasPedestal: false, hasTravelLock: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Botanical Reserve',
            values: { colorway: 'amber_botanical', accentColor: '', bottleSlenderness: 1.20, hasPedestal: true, hasTravelLock: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Obsidian Spa Night',
            values: { colorway: 'obsidian_spa', accentColor: '#00E5FF', bottleSlenderness: 1.05, hasPedestal: true, hasTravelLock: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Blush Quartz Display',
            values: { colorway: 'blush_quartz', accentColor: '#D4A24C', bottleSlenderness: 0.90, hasPedestal: true, hasTravelLock: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['glass_serum_dropper', 'ceramic_face_cream_jar', 'luxury_perfume_flacon', 'marble_vanity_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frosted_sage', 'blush_quartz', 'amber_botanical', 'obsidian_spa'], 'frosted_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleSlenderness = clamp(options.bottleSlenderness, 0.85, 1.20, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasTravelLock = options.hasTravelLock !== undefined ? Boolean(options.hasTravelLock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleSlenderness, hasPedestal, hasTravelLock, nightMode, scale: S });

    const PALETTES = {
        frosted_sage: {
            glass: '#D6E6DC',
            lotion: '#F3F2E8',
            label: '#F7F3EA',
            ink: '#25362E',
            metal: '#C9A462',
            pumpHead: '#2A332E',
            plinth: '#3B4240',
            plinthTop: '#C9C4B8',
            lock: '#D8D4C8',
            glow: '#7CE8C8',
            edition: 'BOTANICAL NO. 04',
            formula: 'CERAMIDE + GREEN TEA'
        },
        blush_quartz: {
            glass: '#F0D9DC',
            lotion: '#FAF0EE',
            label: '#FFF7F5',
            ink: '#452A30',
            metal: '#D6A493',
            pumpHead: '#432D32',
            plinth: '#48383C',
            plinthTop: '#DECBC8',
            lock: '#F2E4E2',
            glow: '#FF9EB5',
            edition: 'ROSE QUARTZ NO. 09',
            formula: 'PEPTIDE + DAMASK ROSE'
        },
        amber_botanical: {
            glass: '#C98A4B',
            lotion: '#F5E4C8',
            label: '#F4EBD9',
            ink: '#3A2718',
            metal: '#CFA052',
            pumpHead: '#2B221C',
            plinth: '#3A2E26',
            plinthTop: '#BFA98E',
            lock: '#2D241E',
            glow: '#FFB347',
            edition: 'APOTHECARY NO. 12',
            formula: 'SQUALANE + CEDARWOOD'
        },
        obsidian_spa: {
            glass: '#4B5662',
            lotion: '#DCE2E8',
            label: '#222831',
            ink: '#EEF3F7',
            metal: '#B8C4D0',
            pumpHead: '#1C2026',
            plinth: '#1E232A',
            plinthTop: '#333B46',
            lock: '#545E6A',
            glow: '#00E5FF',
            edition: 'MINERAL SPA NO. 01',
            formula: 'HYALURONIC + VOLCANIC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frosted_sage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const rBottle = (0.215 / Math.sqrt(bottleSlenderness)) * S;
    const bottleBodyH = 0.56 * bottleSlenderness * S;
    const plinthBaseH = 0.105 * S;
    const plinthBaseY = 0.012 * S;
    const plinthBaseTopY = plinthBaseY + plinthBaseH;
    const plinthTopY = hasPedestal ? (plinthBaseTopY + 0.024 * S) : 0;
    const bottleBaseY = hasPedestal ? (plinthTopY - 0.006 * S) : 0;

    const L = strictLayout({
        S,
        rBottle,
        bottleBodyH,
        rNeck: 0.074 * S,
        rCollar: 0.090 * S,
        collarH: 0.104 * S,
        rStem: 0.029 * S,
        rHead: 0.082 * S,
        headH: 0.100 * S,
        plinthW: 0.72 * S,
        plinthD: 0.60 * S,
        plinthBaseH,
        plinthBaseY,
        plinthBaseTopY,
        plinthTopY,
        bottleBaseY,
        collarBaseY: bottleBaseY + bottleBodyH * 0.955,
        collarTopY: bottleBaseY + bottleBodyH * 0.955 + 0.104 * S,
        pumpPivotY: bottleBaseY + bottleBodyH * 0.955 + 0.104 * S + 0.086 * S,
        labelBotY: bottleBodyH * 0.17,
        labelTopY: bottleBodyH * 0.69,
        rOrbit: rBottle * 1.56
    });

    const latheSeg = lodSeg(32, 18);

    const matGlass = makeMat('mat_frosted_glass', 'glass_clear', {
        color: pal.glass,
        transparent: true,
        opacity: 0.46,
        roughness: 0.24,
        metalness: 0.06,
        clearcoat: 0.32,
        clearcoatRoughness: 0.24,
        side: THREE.FrontSide,
        depthWrite: false,
        transparentLayer: 'outer',
        renderOrder: 6
    });
    const matLotion = makeMat('mat_lotion_core', 'primary_surface', {
        color: pal.lotion,
        roughness: 0.30,
        metalness: 0.02,
        hdrClearcoat: 0.55,
        aoBottom: 0.84,
        aoTop: 1.02
    });
    const matLabelPaper = makeMat('mat_label_paper', 'cloth_accent', {
        color: pal.label,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth',
        normalScale: 0.28
    });
    const matMetal = makeMat('mat_pump_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matPumpHead = makeMat('mat_pump_head', 'secondary_trim', {
        color: pal.pumpHead,
        roughness: 0.46,
        metalness: 0.05,
        hdrClearcoat: 0.22
    });
    const matDipTube = makeMat('mat_dip_tube', 'glass_clear', {
        color: '#E6EEF2',
        transparent: true,
        opacity: 0.52,
        roughness: 0.16,
        metalness: 0.04,
        side: THREE.FrontSide,
        depthWrite: false,
        transparentLayer: 'inner',
        renderOrder: 4
    });
    const matLockClip = makeMat('mat_travel_lock', 'secondary_trim', {
        color: pal.lock,
        roughness: 0.52,
        metalness: 0.04
    });
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'stone',
        normalScale: 0.40
    });
    const matPlinthTop = makeMat('mat_plinth_deck', 'stone_mineral', {
        color: pal.plinthTop,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'stone',
        normalScale: 0.30
    });
    const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
        color: '#23272E',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_accent_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frosted_sage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_frosted_glass) matByName.mat_frosted_glass.color.set(p.glass);
        if (matByName.mat_lotion_core) matByName.mat_lotion_core.color.set(p.lotion);
        if (matByName.mat_label_paper) matByName.mat_label_paper.color.set(p.label);
        if (matByName.mat_pump_metal) matByName.mat_pump_metal.color.set(p.metal);
        if (matByName.mat_pump_head) matByName.mat_pump_head.color.set(p.pumpHead);
        if (matByName.mat_travel_lock) matByName.mat_travel_lock.color.set(p.lock);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
        if (matByName.mat_plinth_deck) matByName.mat_plinth_deck.color.set(p.plinthTop);
        if (matByName.mat_accent_glow) {
            matByName.mat_accent_glow.color.set(g);
            setDayEmissive(matByName.mat_accent_glow, g, 0.22);
            setNightEmissive(matByName.mat_accent_glow, g, 1.45);
        }
    });

    if (hasPedestal) {
        const footGeo = makeRoundedBox(0.11 * S, 0.020 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.38), 0.010 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthBase = markNamedPart(makeMesh(
            'showcase_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinthBase.position.set(0, L.plinthBaseY + L.plinthBaseH * 0.5, 0);
        animGroup.add(plinthBase);

        const upperDeckH = 0.032 * S;
        const plinthUpper = markNamedPart(makeMesh(
            'showcase_plinth_upper_tier',
            makeRoundedBox(L.plinthW * 0.84, upperDeckH, L.plinthD * 0.84, 0.018 * S, 3, roleProfile.smoothness),
            matPlinthTop
        ));
        plinthUpper.position.set(0, L.plinthBaseTopY + upperDeckH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinthUpper);

        const inlayGeo = makeLatheProfile([
            [L.rBottle * 1.03, 0.0],
            [L.rBottle * 1.15, 0.0],
            [L.rBottle * 1.16, 0.008 * S],
            [L.rBottle * 1.12, 0.013 * S],
            [L.rBottle * 1.04, 0.013 * S],
            [L.rBottle * 1.03, 0.0]
        ], latheSeg);
        const brassInlay = makeMesh('showcase_plinth_brass_inlay', inlayGeo, matMetal);
        brassInlay.position.set(0, L.plinthTopY - 0.004 * S, 0);
        animGroup.add(brassInlay);

        const glowRingGeo = new THREE.TorusGeometry(L.rBottle * 1.175, 0.0065 * S, 8, latheSeg);
        const glowRing = makeMesh('showcase_plinth_glow_ring', glowRingGeo, matGlow, false);
        glowRing.rotation.x = Math.PI * 0.5;
        glowRing.position.set(0, L.plinthTopY + 0.003 * S, 0);
        animGroup.add(glowRing);

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14181E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F5F7FA';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(pal.edition, w * 0.5, h * 0.48, w - 44);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('250 ML  |  FROSTED GLASS', w * 0.5, h * 0.78, w - 44);
        }, {
            width: 512,
            height: 144,
            transparent: false,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.050 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bottleBaseY + L.bottleBodyH * 0.48, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.60 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rOrbit, 0.0085 * S, 8, latheSeg);
        const haloMesh = makeMesh('showcase_orbit_halo', haloGeo, matMetal, false);
        haloMesh.rotation.set(0.36, 0, -0.22);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(haloMesh);

        const pearlGeo = new THREE.SphereGeometry(0.020 * S, 12, 10);
        for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
            const px = Math.cos(ang) * L.rOrbit;
            const pz = Math.sin(ang) * L.rOrbit;
            const pearl = makeMesh(`showcase_orbit_pearl_${idx}`, pearlGeo, idx === 0 ? matGlow : matLotion, false);
            const pt = new THREE.Vector3(px, 0, pz).applyEuler(new THREE.Euler(0.36, 0, -0.22));
            pearl.position.copy(pt);
            pearl.userData.allowFloat = true;
            ringPivot.add(pearl);
        }
        pearlGeo.dispose();
    }

    const heelGeo = makeLatheProfile([
        [0, 0],
        [L.rBottle * 0.84, 0],
        [L.rBottle * 0.89, 0.010 * S],
        [L.rBottle * 0.89, 0.028 * S],
        [L.rBottle * 0.82, 0.036 * S],
        [0, 0.036 * S]
    ], latheSeg);
    const heelMesh = makeMesh('bottle_base_heel', heelGeo, matPlinthTop);
    heelMesh.position.set(0, L.bottleBaseY, 0);
    animGroup.add(heelMesh);

    const coreTopY = L.bottleBodyH * 0.79;
    const rCore = L.rBottle * 0.845;
    const coreGeo = makeLatheProfile([
        [0, 0.034 * S],
        [rCore * 0.92, 0.034 * S],
        [rCore, 0.068 * S],
        [rCore, L.bottleBodyH * 0.71],
        [rCore * 0.96, L.bottleBodyH * 0.76],
        [rCore * 0.74, coreTopY],
        [rCore * 0.35, coreTopY - 0.008 * S],
        [0, coreTopY - 0.010 * S]
    ], latheSeg);
    const coreMesh = markNamedPart(makeMesh('lotion_emulsion_core', coreGeo, matLotion));
    coreMesh.position.set(0, L.bottleBaseY, 0);
    animGroup.add(coreMesh);

    const dipGeo = makeTaperedTube([
        [0, L.collarBaseY + 0.04 * S, 0],
        [0, L.bottleBaseY + L.bottleBodyH * 0.65, -0.004 * S],
        [-0.010 * S, L.bottleBaseY + L.bottleBodyH * 0.32, -0.022 * S],
        [-0.028 * S, L.bottleBaseY + 0.052 * S, -0.056 * S]
    ], 0.010 * S, 12, 8, { profile: 'round' });
    const dipMesh = makeMesh('dip_tube_internal', dipGeo, matDipTube, false);
    animGroup.add(dipMesh);

    const glassGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rBottle * 0.86, 0.004 * S],
        [L.rBottle * 0.955, 0.024 * S],
        [L.rBottle * 0.995, 0.064 * S],
        [L.rBottle, L.bottleBodyH * 0.16],
        [L.rBottle, L.bottleBodyH * 0.71],
        [L.rBottle * 0.975, L.bottleBodyH * 0.79],
        [L.rBottle * 0.87, L.bottleBodyH * 0.865],
        [L.rBottle * 0.64, L.bottleBodyH * 0.925],
        [L.rNeck * 1.12, L.bottleBodyH * 0.958],
        [L.rNeck, L.bottleBodyH * 0.985],
        [L.rNeck, L.bottleBodyH + 0.048 * S],
        [0, L.bottleBodyH + 0.048 * S]
    ], latheSeg);
    const glassBottle = markNamedPart(makeMesh('bottle_frosted_shell', glassGeo, matGlass));
    glassBottle.position.set(0, L.bottleBaseY, 0);
    animGroup.add(glassBottle);

    const rLabelIn = L.rBottle + 0.0012 * S;
    const rLabelOut = L.rBottle + 0.0052 * S;
    const sleeveGeo = makeLatheProfile([
        [rLabelIn, L.labelBotY],
        [rLabelOut, L.labelBotY + 0.003 * S],
        [rLabelOut, L.labelTopY - 0.003 * S],
        [rLabelIn, L.labelTopY],
        [rLabelIn, L.labelBotY]
    ], latheSeg);
    const labelSleeve = markNamedPart(makeMesh('bottle_label_sleeve', sleeveGeo, matLabelPaper));
    labelSleeve.position.set(0, L.bottleBaseY, 0);
    animGroup.add(labelSleeve);

    const labelH = L.labelTopY - L.labelBotY;
    const matFrontLabel = makeCanvasDecal('mat_front_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 2;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);

        ctx2d.fillStyle = pal.ink;
        ctx2d.textAlign = 'center';
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('A T E L I E R   B O T A N I C A', w * 0.5, 96, w - 90);

        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, 122);
        ctx2d.lineTo(w * 0.72, 122);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.ink;
        ctx2d.font = 'bold 54px serif';
        ctx2d.fillText('VELVET', w * 0.5, 205, w - 90);
        ctx2d.font = 'bold 42px serif';
        ctx2d.fillText('LOTION', w * 0.5, 258, w - 90);

        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 310, 26, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.label;
        ctx2d.font = 'bold 26px serif';
        ctx2d.fillText('04', w * 0.5, 319, 44);

        ctx2d.fillStyle = pal.ink;
        ctx2d.font = '600 21px sans-serif';
        ctx2d.fillText(pal.formula, w * 0.5, 382, w - 90);
        ctx2d.font = '500 18px sans-serif';
        ctx2d.fillText('DAILY BARRIER HYDRATING EMULSION', w * 0.5, 416, w - 90);

        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('250 mL  e  8.4 FL. OZ.', w * 0.5, 464, w - 90);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

    mountSurfaceDecal('bottle_front_label', labelSleeve, matFrontLabel, [L.rBottle * 1.24, labelH * 0.86], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const matRearLabel = makeCanvasDecal('mat_rear_label_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.label;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);

        ctx2d.fillStyle = pal.ink;
        ctx2d.textAlign = 'left';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('DIRECTIONS', 52, 82, w - 104);
        ctx2d.font = '400 19px sans-serif';
        ctx2d.fillText('Dispense 1-2 pumps onto clean dry skin.', 52, 114, w - 104);
        ctx2d.fillText('Massage gently morning and evening.', 52, 142, w - 104);

        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('KEY INGREDIENTS', 52, 198, w - 104);
        ctx2d.font = '400 18px sans-serif';
        ctx2d.fillText('Aqua, Glycerin, Squalane, Ceramide NP,', 52, 230, w - 104);
        ctx2d.fillText('Camellia Sinensis Leaf Extract, Panthenol,', 52, 256, w - 104);
        ctx2d.fillText('Butyrospermum Parkii Butter, Tocopherol.', 52, 282, w - 104);

        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(52, 322);
        ctx2d.lineTo(w - 52, 322);
        ctx2d.stroke();

        // Barcode stripes
        ctx2d.fillStyle = pal.ink;
        for (let i = 0; i < 24; i++) {
            const bw = (i % 3 === 0) ? 7 : 3;
            ctx2d.fillRect(54 + i * 11, 348, bw, 84);
        }
        // PAO 12M badge
        ctx2d.strokeStyle = pal.ink;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(344, 356, 104, 72);
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('12M', 396, 404, 92);
        ctx2d.font = '600 17px sans-serif';
        ctx2d.fillText('RECYCLABLE GLASS', w * 0.5, 468, w - 90);
    }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

    mountSurfaceDecal('bottle_rear_label', labelSleeve, matRearLabel, [L.rBottle * 1.12, labelH * 0.80], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const neckRingGeo = makeLatheProfile([
        [0, 0],
        [L.rNeck * 1.18, 0],
        [L.rNeck * 1.22, 0.012 * S],
        [L.rNeck * 1.14, 0.024 * S],
        [0, 0.024 * S]
    ], latheSeg);
    const neckRing = makeMesh('bottle_neck_thread_ring', neckRingGeo, matGlass);
    neckRing.position.set(0, L.collarBaseY - 0.012 * S, 0);
    animGroup.add(neckRing);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.96, 0],
        [L.rCollar, 0.010 * S],
        [L.rCollar, L.collarH - 0.012 * S],
        [L.rCollar * 0.94, L.collarH],
        [0, L.collarH]
    ], latheSeg);
    const collarMesh = markNamedPart(makeMesh('collar_main_body', collarGeo, matMetal));
    collarMesh.position.set(0, L.collarBaseY, 0);
    animGroup.add(collarMesh);

    const collarBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.90, 0],
        [L.rCollar * 0.86, 0.014 * S],
        [L.rStem * 1.65, 0.026 * S],
        [0, 0.026 * S]
    ], latheSeg);
    const collarBezel = makeMesh('collar_top_bezel', collarBezelGeo, matPumpHead);
    collarBezel.position.set(0, L.collarTopY - 0.004 * S, 0);
    animGroup.add(collarBezel);

    const ribCount = 10;
    const ribGeo = makeRoundedBox(0.013 * S, L.collarH * 0.72, 0.013 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < ribCount; i++) {
        const ang = (i / ribCount) * Math.PI * 2;
        const rib = makeMesh(`collar_grip_rib_${i}`, ribGeo, matMetal);
        rib.position.set(Math.sin(ang) * (L.rCollar - 0.001 * S), L.collarBaseY + L.collarH * 0.5, Math.cos(ang) * (L.rCollar - 0.001 * S));
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    if (hasTravelLock) {
        const lockY = L.collarTopY + 0.044 * S;
        const rClip = L.rStem + 0.012 * S;
        const clipPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI * 0.72 + (i / 12) * Math.PI * 1.44;
            clipPts.push([Math.cos(ang) * rClip, lockY, Math.sin(ang) * rClip]);
        }
        const clipGeo = makeTaperedTube(clipPts, 0.012 * S, 16, 8, {
            profile: 'rect',
            aspect: 2.1,
            normalHint: [0, 1, 0]
        });
        const clipMesh = markNamedPart(makeMesh('travel_lock_c_clip', clipGeo, matLockClip));
        animGroup.add(clipMesh);

        const pullTab = makeMesh(
            'travel_lock_pull_tab',
            makeRoundedBox(0.068 * S, 0.036 * S, 0.022 * S, 0.006 * S, 2, 2.5),
            matLockClip
        );
        pullTab.position.set(rClip + 0.032 * S, lockY, 0);
        animGroup.add(pullTab);

        const tabRidge = makeMesh(
            'travel_lock_grip_ridge',
            makeRoundedBox(0.010 * S, 0.026 * S, 0.028 * S, 0.003 * S, 2, 2.4),
            matMetal
        );
        tabRidge.position.set(rClip + 0.056 * S, lockY, 0);
        animGroup.add(tabRidge);
    }

    const pumpHeadPivot = markNamedPart(mountPivotAtLocal('pump_head_pivot', animGroup, [0, L.pumpPivotY, 0], {
        role: 'pump_actuator',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.048 * S, 0] },
        defaultOpenRatio: 0
    }));

    const stemGeo = makeLatheProfile([
        [0, -0.105 * S],
        [L.rStem, -0.105 * S],
        [L.rStem, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(18, 12));
    const stemMesh = makeMesh('pump_piston_stem', stemGeo, matMetal);
    pumpHeadPivot.add(stemMesh);

    const headCapGeo = makeLatheProfile([
        [0, 0],
        [L.rHead * 0.86, 0],
        [L.rHead, 0.016 * S],
        [L.rHead * 0.99, L.headH * 0.76],
        [L.rHead * 0.90, L.headH * 0.94],
        [L.rHead * 0.74, L.headH],
        [L.rHead * 0.40, L.headH - 0.004 * S],
        [0, L.headH - 0.006 * S]
    ], latheSeg);
    const headCap = markNamedPart(makeMesh('pump_head_cap', headCapGeo, matPumpHead));
    pumpHeadPivot.add(headCap);

    const headTrimGeo = makeLatheProfile([
        [L.rHead * 0.92, L.headH * 0.14],
        [L.rHead * 1.03, L.headH * 0.14],
        [L.rHead * 1.03, L.headH * 0.25],
        [L.rHead * 0.92, L.headH * 0.25],
        [L.rHead * 0.92, L.headH * 0.14]
    ], latheSeg);
    const headTrim = makeMesh('pump_head_top_bezel', headTrimGeo, matMetal);
    pumpHeadPivot.add(headTrim);

    const matTopCap = makeCanvasDecal('mat_top_cap_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.pumpHead;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0.25 * Math.PI, 1.75 * Math.PI);
        ctx2d.stroke();

        // Arrow head pointing forward (+Z -> -V on +y face)
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.42, h * 0.30);
        ctx2d.lineTo(w * 0.58, h * 0.30);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#EAECEF';
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('OPEN', w * 0.5, h * 0.56, w * 0.62);
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('PRESS', w * 0.5, h * 0.72, w * 0.58);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.08 });

    mountSurfaceDecal('pump_top_icon_decal', headCap, matTopCap, [L.rHead * 1.38, L.rHead * 1.38], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: pumpHeadPivot
    });

    const spoutGeo = makeTaperedTube([
        [0, L.headH * 0.56, L.rHead * 0.35],
        [0, L.headH * 0.58, L.rHead * 1.15],
        [0, L.headH * 0.52, L.rHead * 2.15],
        [0, L.headH * 0.40, L.rHead * 2.85],
        [0, L.headH * 0.18, L.rHead * 3.16]
    ], [0.028 * S, 0.024 * S, 0.020 * S, 0.017 * S, 0.014 * S], 18, 12, {
        profile: 'd_trim',
        aspect: 0.80,
        normalHint: [0, 1, 0]
    });
    const spoutMesh = markNamedPart(makeMesh('pump_spout_body', spoutGeo, matPumpHead));
    pumpHeadPivot.add(spoutMesh);

    const nozzleRingGeo = new THREE.TorusGeometry(0.0155 * S, 0.004 * S, 8, 16);
    const nozzleRing = makeMesh('pump_spout_nozzle_ring', nozzleRingGeo, matMetal);
    nozzleRing.position.set(0, L.headH * 0.19, L.rHead * 3.15);
    nozzleRing.rotation.x = Math.PI * 0.36;
    pumpHeadPivot.add(nozzleRing);

    const dropletGeo = new THREE.SphereGeometry(0.0135 * S, 12, 10);
    dropletGeo.scale(0.92, 1.24, 0.92);
    const dropletMesh = makeMesh('pump_spout_droplet', dropletGeo, matLotion);
    dropletMesh.position.set(0, L.headH * 0.08, L.rHead * 3.18);
    pumpHeadPivot.add(dropletMesh);

    addSocket('label_anchor', animGroup, [0, L.pumpPivotY + L.headH + 0.14 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_lotion_pump_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}