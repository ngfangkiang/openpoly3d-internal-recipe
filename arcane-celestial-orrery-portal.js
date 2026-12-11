// Asset: arcane_celestial_orrery_portal | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped octagonal marble dais, twin curved elven rune pylons, keystone crown arch,
// 2–3 nested gimbal celestial orrery rings (Z/Y/X rotary_mechanism), central arcane vortex core, and asymmetric reliquary lectern & crystal pylon.

export const meta = {
    id: 'arcane_celestial_orrery_portal',
    name: 'Arcane Celestial Orrery Portal',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['portal_gateway', 'rotary_orrery', 'night_emissive', 'equippable_sockets'],
    sceneTags: ['portal', 'orrery', 'arcane', 'celestial', 'elven', 'fantasy', 'monument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_ivory', options: ['astral_ivory', 'midnight_obsidian', 'sylvan_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portalRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.30, max: 1.85, step: 0.15 },
        ringTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasSideReliquary: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Ivory Orrery', values: { colorway: 'astral_ivory', accentColor: '', portalRadius: 1.55, ringTiers: 3, hasSideReliquary: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sylvan Waygate', values: { colorway: 'sylvan_jade', accentColor: '', portalRadius: 1.30, ringTiers: 2, hasSideReliquary: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Grand Portal', values: { colorway: 'midnight_obsidian', accentColor: '', portalRadius: 1.85, ringTiers: 3, hasSideReliquary: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Awakened Astral Rift', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', portalRadius: 1.60, ringTiers: 3, hasSideReliquary: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Twin-Ring Gate', values: { colorway: 'astral_ivory', accentColor: '#FF3B6B', portalRadius: 1.70, ringTiers: 2, hasSideReliquary: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['elven_starlight_observatory', 'arcane_rune_waystone', 'celestial_astrolabe_pedestal', 'crystal_leyline_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeShockwaveRingGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeVfxAlphaGradient, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_ivory', 'midnight_obsidian', 'sylvan_jade'], 'astral_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portalRadius = clamp(options.portalRadius, 1.30, 1.85, 1.55);
    const ringTiers = clampInt(options.ringTiers, 2, 3, 3);
    const hasSideReliquary = options.hasSideReliquary !== undefined ? Boolean(options.hasSideReliquary) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, portalRadius, ringTiers, hasSideReliquary, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        astral_ivory: {
            stone: '#E8E2D5', stoneDark: '#8E94A0', brass: '#D4A24C',
            silver: '#C2CDD8', wood: '#6E4726', crystal: '#8FD3F4', glow: '#00E5FF', vortex: '#2F6FD6'
        },
        midnight_obsidian: {
            stone: '#484E5C', stoneDark: '#2E333E', brass: '#DCAA4E',
            silver: '#B8C4D4', wood: '#523420', crystal: '#B68EF4', glow: '#A855FF', vortex: '#6D28D9'
        },
        sylvan_jade: {
            stone: '#D6DDD4', stoneDark: '#5D6E64', brass: '#CEA048',
            silver: '#BDD0C8', wood: '#6A4928', crystal: '#7BE8C8', glow: '#2EE8A5', vortex: '#1D8A6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPortal = portalRadius * S;
    const plinthLowH = 0.24 * S;
    const plinthTopH = 0.22 * S;
    const deckTopY = plinthLowH + plinthTopH - 0.015 * S;
    const portalCenterY = deckTopY + rPortal + 0.34 * S;
    const pierX = rPortal + 0.44 * S;
    const pierBaseH = 0.48 * S;
    const pierShaftH = rPortal * 1.48;
    const crownTopY = portalCenterY + rPortal + 0.72 * S;

    const L = strictLayout({
        S,
        rPortal,
        rPlinthLow: rPortal + 1.32 * S,
        rPlinthTop: rPortal + 0.94 * S,
        plinthLowH,
        plinthTopH,
        deckTopY,
        portalCenterY,
        pierX,
        pierBaseW: 0.74 * S,
        pierBaseH,
        pierBaseD: 0.86 * S,
        pierShaftW: 0.52 * S,
        pierShaftH,
        pierShaftD: 0.62 * S,
        rOuterRing: rPortal - 0.06 * S,
        rInnerRing: rPortal - 0.34 * S,
        rMeridianRing: rPortal - 0.60 * S,
        rVortexOuter: rPortal - 0.42 * S,
        crownTopY,
        ringTiers,
        hasSideReliquary
    });

    const matStone = makeMat('mat_orrery_stone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary || 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_orrery_stone_dark', 'secondary_trim', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matBrassSpin = makeMat('mat_orrery_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z', microKind: 'metal'
    });
    const matBrassStatic = makeMat('mat_orrery_brass_static', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matSilverSpin = makeMat('mat_orrery_silver_spin', 'metal_hardware', {
        color: pal.silver, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z', microKind: 'metal'
    });
    const matWood = makeMat('mat_orrery_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03
    });
    const matCrystal = makeMat('mat_orrery_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.22,
        transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_orrery_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const vortexTex = makeVfxAlphaGradient('rune_ring', {
        size: 256, steps: 6, colorRamp: [pal.vortex, glowHex, '#FFFFFF', glowHex]
    });
    const matVortex = makeMat('mat_orrery_vortex', 'emissive_core', {
        color: glowHex, map: vortexTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_orrery_stone) matByName.mat_orrery_stone.color.set(p.stone);
        if (matByName.mat_orrery_stone_dark) matByName.mat_orrery_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_orrery_brass_spin) matByName.mat_orrery_brass_spin.color.set(p.brass);
        if (matByName.mat_orrery_brass_static) matByName.mat_orrery_brass_static.color.set(p.brass);
        if (matByName.mat_orrery_silver_spin) matByName.mat_orrery_silver_spin.color.set(p.silver);
        if (matByName.mat_orrery_crystal) matByName.mat_orrery_crystal.color.set(p.crystal);
        if (matByName.mat_orrery_glow) {
            matByName.mat_orrery_glow.color.set(g);
            setDayEmissive(matByName.mat_orrery_glow, g, 0.38);
            setNightEmissive(matByName.mat_orrery_glow, g, 1.65);
        }
        if (matByName.mat_orrery_vortex) {
            matByName.mat_orrery_vortex.color.set(g);
            setDayEmissive(matByName.mat_orrery_vortex, g, 0.48);
            setNightEmissive(matByName.mat_orrery_vortex, g, 1.55);
        }
    });

    const makePolygonPts = (sides, radius, rotOffset = 0) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const a = rotOffset + (i / sides) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const makeAnnulusGeo = (rOut, rIn, depth, bevel, segs = 32) => {
        const outerPts = makePolygonPts(segs, rOut, 0);
        const innerPts = [];
        for (let i = segs - 1; i >= 0; i--) {
            const a = (i / segs) * Math.PI * 2;
            innerPts.push([Math.cos(a) * rIn, Math.sin(a) * rIn]);
        }
        return makeBeveledExtrude(outerPts, depth, bevel, {
            axis: 'z', bevelSegments: 2, holes: [innerPts]
        });
    };

    // 1. Stepped Octagonal Dais & Front/Rear Approach Steps
    const octLowGeo = makeBeveledExtrude(makePolygonPts(8, L.rPlinthLow, Math.PI / 8), L.plinthLowH, 0.03 * S, {
        axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2
    });
    const plinthLow = markNamedPart(makeMesh('orrery_plinth_lower', octLowGeo, matStoneDark));
    plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
    animGroup.add(plinthLow);

    const octTopGeo = makeBeveledExtrude(makePolygonPts(8, L.rPlinthTop, Math.PI / 8), L.plinthTopH, 0.025 * S, {
        axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2
    });
    const plinthTop = markNamedPart(makeMesh('orrery_plinth_upper', octTopGeo, matStone));
    plinthTop.position.set(0, L.plinthLowH - 0.015 * S + L.plinthTopH * 0.5, 0);
    animGroup.add(plinthTop);

    const brassTrimRingGeo = makeAnnulusGeo(L.rPlinthTop * 0.88, L.rPlinthTop * 0.83, 0.028 * S, 0.008 * S, lodSeg(24, 16));
    const deckBrassRing = makeMesh('orrery_deck_brass_inlay', brassTrimRingGeo, matBrassStatic);
    deckBrassRing.rotation.x = Math.PI * 0.5;
    deckBrassRing.position.set(0, L.deckTopY + 0.006 * S, 0);
    animGroup.add(deckBrassRing);

    const stepLowerW = 1.48 * S, stepUpperW = 1.24 * S, stepD = 0.44 * S;
    const stepBaseZ = L.rPlinthTop * Math.cos(Math.PI / 8);
    const stepLowGeo = makeRoundedBox(stepLowerW, L.plinthLowH * 0.62, stepD, 0.025 * S, 2, 2.5);
    const stepHighGeo = makeRoundedBox(stepUpperW, L.plinthLowH + L.plinthTopH * 0.45, stepD * 0.85, 0.025 * S, 2, 2.5);
    const curbGeo = makeRoundedBox(0.14 * S, L.plinthLowH + L.plinthTopH * 0.72, stepD * 1.42, 0.02 * S, 2, 2.5);
    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const st1 = makeMesh(`orrery_step_low_${tag}`, stepLowGeo, matStoneDark);
        st1.position.set(0, L.plinthLowH * 0.31, sz * (stepBaseZ + stepD * 0.72));
        const st2 = makeMesh(`orrery_step_high_${tag}`, stepHighGeo, matStone);
        st2.position.set(0, (L.plinthLowH + L.plinthTopH * 0.45) * 0.5, sz * (stepBaseZ + stepD * 0.16));
        animGroup.add(st1, st2);
        for (const sx of [-1, 1]) {
            const curb = makeMesh(`orrery_step_curb_${tag}_${sx > 0 ? 'l' : 'r'}`, curbGeo, matStoneDark);
            curb.position.set(sx * (stepLowerW * 0.5 + 0.05 * S), (L.plinthLowH + L.plinthTopH * 0.72) * 0.5, sz * (stepBaseZ + stepD * 0.34));
            animGroup.add(curb);
        }
    }
    stepLowGeo.dispose(); stepHighGeo.dispose(); curbGeo.dispose();

    // 512px Circular Star-Chart Floor Decal
    const starChartMat = makeCanvasDecal('mat_orrery_starchart_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.22, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * w * 0.22);
            ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const chartDiam = L.rPlinthTop * 1.48;
    mountSurfaceDecal('orrery_floor_starchart', plinthTop, starChartMat, [chartDiam, chartDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 2. Twin Elven Rune Pylons & Celestial Crown Arch
    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierBaseW, L.pierBaseH, L.pierBaseD, 0.045 * S, 2, 2.4, 0.90));
    const pierShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierShaftW, L.pierShaftH, L.pierShaftD, 0.04 * S, 2, 2.45, 0.84));
    const pierCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierShaftW + 0.12 * S, 0.14 * S, L.pierShaftD + 0.12 * S, 0.03 * S, 2, 2.5));
    const pierNicheGeo = makeRecessedPanel(0.32 * S, 0.82 * S, 0.14 * S, 0.05 * S, 0.08 * S, 0.015 * S);
    const pierRuneMat = makeCanvasDecal('mat_orrery_pier_rune', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stoneDark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 42); ctx2d.lineTo(w * 0.5, h - 42);
        ctx2d.moveTo(w * 0.28, h * 0.30); ctx2d.lineTo(w * 0.5, h * 0.18); ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.moveTo(w * 0.28, h * 0.70); ctx2d.lineTo(w * 0.5, h * 0.82); ctx2d.lineTo(w * 0.72, h * 0.70);
        ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.18, 0, Math.PI * 2); ctx2d.stroke();
    }, {
        width: 256, height: 512, roughness: 0.32, metalness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const pierGroups = [];
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const pGrp = makeGroup(`orrery_pier_${side}_group`);
        animGroup.add(pGrp);
        pierGroups.push(pGrp);

        const pBase = markNamedPart(makeMesh(`orrery_pier_base_${side}`, pierBaseGeo, matStoneDark));
        pBase.position.set(sx * L.pierX, L.deckTopY - 0.02 * S + L.pierBaseH * 0.5, 0);
        pGrp.add(pBase);

        const shaftBotY = L.deckTopY + L.pierBaseH - 0.05 * S;
        const pShaft = markNamedPart(makeMesh(`orrery_pier_shaft_${side}`, pierShaftGeo, matStone));
        pShaft.position.set(sx * L.pierX, shaftBotY + L.pierShaftH * 0.5, 0);
        pGrp.add(pShaft);

        for (const [ci, frac] of [[1, 0.12], [2, 0.88]]) {
            const collar = makeMesh(`orrery_pier_collar_${side}_${ci}`, pierCollarGeo, matBrassStatic);
            collar.position.set(sx * L.pierX, shaftBotY + L.pierShaftH * frac, 0);
            pGrp.add(collar);
        }

        const nicheY = shaftBotY + L.pierShaftH * 0.48;
        const taperAtNiche = 1 - 0.16 * 0.48;
        const wallHalfD = L.pierShaftD * 0.5 * taperAtNiche;
        for (const sz of [1, -1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const niche = makeMesh(`orrery_pier_niche_${side}_${fTag}`, pierNicheGeo, matStoneDark);
            niche.position.set(sx * L.pierX, nicheY, sz * (wallHalfD + 0.045 * S));
            niche.rotation.y = sz > 0 ? 0 : Math.PI;
            pGrp.add(niche);
            mountSurfaceDecal(`orrery_pier_rune_${side}_${fTag}`, niche, pierRuneMat, [0.20 * S, 0.66 * S], {
                face: sz > 0 ? '+z' : '-z', insideRecess: true, recessDepth: 0.075 * S, surfaceOffset: 0.006 * S, parent: pGrp
            });
        }

        // Inward mechanical trunnion cradle bridging pier to outer orrery ring
        const trunOuterX = sx * (L.pierX - L.pierShaftW * 0.35);
        const trunInnerX = sx * (L.rOuterRing + 0.01 * S);
        makeStrutBetween(`orrery_trunnion_arm_${side}`, [trunOuterX, L.portalCenterY, 0], [trunInnerX, L.portalCenterY, 0], [0.11 * S, 0.075 * S], matBrassStatic, {
            parent: pGrp, embed: 0.04 * S
        });
        const trunHousing = makeMesh(`orrery_trunnion_housing_${side}`, makeRoundedBox(0.24 * S, 0.34 * S, 0.34 * S, 0.04 * S, 2, 2.4), matBrassStatic);
        trunHousing.position.set(sx * (L.pierX - L.pierShaftW * 0.44), L.portalCenterY, 0);
        pGrp.add(trunHousing);
    }
    pierBaseGeo.dispose(); pierShaftGeo.dispose(); pierCollarGeo.dispose(); pierNicheGeo.dispose();

    // Sweeping Celestial Crown Arch spanning over portal
    const crownGroup = makeGroup('orrery_crown_group');
    animGroup.add(crownGroup);
    const archPts = [];
    const archRadii = [];
    const archSamples = 15;
    const archR = L.rPortal + 0.44 * S;
    for (let i = 0; i <= archSamples; i++) {
        const t = i / archSamples;
        const ang = Math.PI * 0.06 + t * Math.PI * 0.88;
        const px = Math.cos(ang) * archR;
        const py = L.portalCenterY + Math.sin(ang) * (archR * 0.98) + Math.pow(Math.sin(ang), 3) * 0.16 * S;
        archPts.push([px, py, 0]);
        archRadii.push((0.18 + 0.08 * Math.sin(ang)) * S);
    }
    const crownArchGeo = makeTaperedTube(archPts, archRadii, lodSeg(26, 16), lodSeg(10, 8), {
        profile: 'd_trim', aspect: 1.25, normalHint: [0, 0, 1]
    });
    const crownArch = markNamedPart(makeMesh('orrery_crown_arch', crownArchGeo, matStone));
    crownGroup.add(crownArch);

    // Parallel brass outer filigree rail hugging the crown arch
    const railPts = archPts.map(([x, y, z], idx) => {
        const ang = Math.PI * 0.06 + (idx / archSamples) * Math.PI * 0.88;
        return [x + Math.cos(ang) * 0.16 * S, y + Math.sin(ang) * 0.16 * S, z];
    });
    const crownRail = makeMesh('orrery_crown_brass_rail', makeTaperedTube(railPts, 0.055 * S, lodSeg(24, 14), 8, { profile: 'round' }), matBrassStatic);
    crownGroup.add(crownRail);

    // Sculpted Keystone Crest & Twin Crescent Spire Horns
    const apexY = L.portalCenterY + archR * 0.98 + 0.16 * S;
    const keystone = markNamedPart(makeMesh('orrery_keystone_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.62 * S, 0.52 * S, 0.05 * S, 2, 2.4, 1.18)), matStoneDark));
    keystone.position.set(0, apexY + 0.06 * S, 0);
    crownGroup.add(keystone);

    const spireGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.15 * S, 0.12 * S], [0.09 * S, 0.42 * S], [0.025 * S, 0.66 * S], [0, 0.72 * S]
    ], lodSeg(12, 8));
    const apexSpire = makeMesh('orrery_apex_spire', spireGeo, matBrassStatic);
    apexSpire.position.set(0, apexY + 0.30 * S, 0);
    crownGroup.add(apexSpire);

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.13 * S, 0)));
    const apexGem = makeMesh('orrery_apex_star_gem', apexGemGeo, matGlow);
    apexGem.position.set(0, apexY + 0.82 * S, 0);
    crownGroup.add(apexGem);

    for (const sx of [-1, 1]) {
        const hornPts = [
            [sx * 0.22 * S, apexY + 0.16 * S, 0],
            [sx * 0.44 * S, apexY + 0.34 * S, 0],
            [sx * 0.56 * S, apexY + 0.64 * S, 0],
            [sx * 0.48 * S, apexY + 0.86 * S, 0]
        ];
        const horn = makeMesh(`orrery_crown_horn_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(hornPts, [0.06 * S, 0.05 * S, 0.035 * S, 0.015 * S], 12, 8), matBrassStatic);
        crownGroup.add(horn);
    }

    const keystoneMat = makeCanvasDecal('mat_orrery_keystone_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.28 });
    for (const fName of ['+z', '-z']) {
        mountSurfaceDecal(`orrery_keystone_emblem_${fName === '+z' ? 'f' : 'b'}`, keystone, keystoneMat, [0.36 * S, 0.36 * S], {
            face: fName, shape: 'circle', surfaceOffset: 0.008 * S, parent: crownGroup
        });
    }

    // 3. Nested Rotary Celestial Orrery Rings (rotary_mechanism)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 5, spinAxis: 'z' }
    }));

    const outerRingGeo = makeAnnulusGeo(L.rOuterRing, L.rOuterRing - 0.15 * S, 0.14 * S, 0.02 * S, lodSeg(36, 24));
    const outerRingMesh = markNamedPart(makeMesh('orrery_ring_outer', outerRingGeo, matBrassSpin));
    ringOuterPivot.add(outerRingMesh);

    const nodeFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.18 * S, 0.02 * S, 1, 2.5));
    const gemNodeGeo = makeFaceted(new THREE.OctahedronGeometry(0.065 * S, 0));
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const rMid = L.rOuterRing - 0.075 * S;
        const fin = makeMesh(`orrery_outer_node_${i + 1}`, nodeFinialGeo, matBrassSpin);
        fin.position.set(Math.cos(a) * rMid, Math.sin(a) * rMid, 0);
        fin.rotation.z = a;
        ringOuterPivot.add(fin);
        if (i % 4 === 1) {
            const gem = makeMesh(`orrery_outer_gem_${i + 1}`, gemNodeGeo, matGlow);
            gem.position.set(Math.cos(a) * (L.rOuterRing + 0.04 * S), Math.sin(a) * (L.rOuterRing + 0.04 * S), 0);
            ringOuterPivot.add(gem);
        }
    }
    nodeFinialGeo.dispose(); gemNodeGeo.dispose();

    // Inner Ecliptic Gimbal Ring (spins on Y inside outer ring)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -10, spinAxis: 'y' }
    }));
    const innerRingGeo = makeAnnulusGeo(L.rInnerRing, L.rInnerRing - 0.11 * S, 0.10 * S, 0.016 * S, lodSeg(32, 20));
    const innerRingMesh = markNamedPart(makeMesh('orrery_ring_inner', innerRingGeo, matSilverSpin));
    ringInnerPivot.add(innerRingMesh);

    // Twin gimbal pins along ±Y connecting outer ring to inner ring
    for (const sy of [-1, 1]) {
        makeStrutBetween(`orrery_gimbal_pin_y_${sy > 0 ? 'top' : 'bot'}`, [0, sy * (L.rOuterRing - 0.13 * S), 0], [0, sy * (L.rInnerRing - 0.04 * S), 0], 0.032 * S, matBrassSpin, {
            parent: ringOuterPivot, embed: 0.03 * S
        });
    }

    // Orbiting Celestial Spheres (Ringed Planet & Faceted Moon) bridged to inner ring
    const planetAng = Math.PI * 0.25;
    const rPlanetOrbit = L.rInnerRing - 0.18 * S;
    const px = Math.cos(planetAng) * rPlanetOrbit, py = Math.sin(planetAng) * rPlanetOrbit;
    makeStrutBetween('orrery_planet_arm', [Math.cos(planetAng) * (L.rInnerRing - 0.05 * S), Math.sin(planetAng) * (L.rInnerRing - 0.05 * S), 0], [px, py, 0], 0.022 * S, matBrassSpin, {
        parent: ringInnerPivot, embed: 0.025 * S
    });
    const planetSphere = makeMesh('orrery_planet_orb', new THREE.SphereGeometry(0.11 * S, lodSeg(14, 10), lodSeg(10, 8)), matCrystal);
    planetSphere.position.set(px, py, 0);
    const planetRing = makeMesh('orrery_planet_ring', makeAnnulusGeo(0.19 * S, 0.14 * S, 0.018 * S, 0.005 * S, 20), matBrassSpin);
    planetRing.position.set(px, py, 0);
    planetRing.rotation.set(Math.PI * 0.38, 0.3, 0.2);
    ringInnerPivot.add(planetSphere, planetRing);

    const moonAng = Math.PI * 1.25;
    const rMoonOrbit = L.rInnerRing - 0.17 * S;
    const mx = Math.cos(moonAng) * rMoonOrbit, my = Math.sin(moonAng) * rMoonOrbit;
    makeStrutBetween('orrery_moon_arm', [Math.cos(moonAng) * (L.rInnerRing - 0.05 * S), Math.sin(moonAng) * (L.rInnerRing - 0.05 * S), 0], [mx, my, 0], 0.018 * S, matSilverSpin, {
        parent: ringInnerPivot, embed: 0.025 * S
    });
    const moonOrb = makeMesh('orrery_moon_orb', makeFaceted(new THREE.IcosahedronGeometry(0.08 * S, 0)), matGlow);
    moonOrb.position.set(mx, my, 0);
    ringInnerPivot.add(moonOrb);

    // Optional 3rd Meridian Ring (structure knob: ringTiers >= 3)
    if (ringTiers >= 3) {
        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ringInnerPivot, [0, 0, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'x' }
        }));
        const meridianGeo = makeAnnulusGeo(L.rMeridianRing, L.rMeridianRing - 0.075 * S, 0.07 * S, 0.012 * S, lodSeg(28, 18));
        const meridianMesh = markNamedPart(makeMesh('orrery_ring_meridian', meridianGeo, matBrassSpin));
        rotorPivot.add(meridianMesh);

        for (const sx of [-1, 1]) {
            makeStrutBetween(`orrery_gimbal_pin_x_${sx > 0 ? 'l' : 'r'}`, [sx * (L.rInnerRing - 0.09 * S), 0, 0], [sx * (L.rMeridianRing - 0.03 * S), 0, 0], 0.024 * S, matSilverSpin, {
                parent: ringInnerPivot, embed: 0.025 * S
            });
        }
        const spikeGeo = makeLatheProfile([[0, 0], [0.035 * S, 0], [0.012 * S, 0.14 * S], [0, 0.16 * S]], 6);
        for (let k = 0; k < 4; k++) {
            const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const sp = makeMesh(`orrery_meridian_spike_${k + 1}`, spikeGeo, matSilverSpin);
            sp.position.set(Math.cos(a) * (L.rMeridianRing - 0.03 * S), Math.sin(a) * (L.rMeridianRing - 0.03 * S), 0);
            sp.rotation.z = a + Math.PI * 0.5;
            rotorPivot.add(sp);
        }
        spikeGeo.dispose();
    }

    // 4. Central Arcane Vortex & Levitating Starlight Core
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -14, spinAxis: 'z' }
    }));

    const vortexRingGeo = makeShockwaveRingGeo(L.rVortexOuter * 0.28, L.rVortexOuter, 0.02 * S, {
        radialSeg: lodSeg(28, 18), ringSeg: 4, waveCount: 6, waveAmp: 0.035 * S
    });
    const vortexMesh = markNamedPart(makeMesh('orrery_portal_vortex', vortexRingGeo, matVortex, false));
    vortexMesh.rotation.x = Math.PI * 0.5;
    vortexMesh.userData.allowFloat = true;
    corePivot.add(vortexMesh);

    const lensGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rVortexOuter * 0.58, -0.02 * S], [L.rVortexOuter * 0.72, 0],
        [L.rVortexOuter * 0.58, 0.02 * S], [0, 0.045 * S]
    ], lodSeg(24, 16));
    const portalLens = makeMesh('orrery_portal_lens', lensGeo, matCrystal, false);
    portalLens.rotation.x = Math.PI * 0.5;
    portalLens.userData.allowFloat = true;
    corePivot.add(portalLens);

    const coreCrystal = markNamedPart(makeMesh('orrery_core_star', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0))), matGlow, false));
    coreCrystal.scale.set(0.85, 1.35, 0.85);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    // 5. Twin Front Braziers & Rear Celestial Conduit Manifold (strictly clamped inside plinth)
    const brazierStandGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.11 * S, 0.18 * S],
        [0.09 * S, 0.46 * S], [0.24 * S, 0.58 * S], [0.26 * S, 0.68 * S], [0.18 * S, 0.66 * S], [0, 0.56 * S]
    ], lodSeg(12, 8));
    const flameGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0));
    const brazX = L.rPlinthTop * 0.66;
    const brazZ = L.rPlinthTop * 0.48;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const br = makeMesh(`orrery_brazier_${side}`, brazierStandGeo, matBrassStatic);
        br.position.set(sx * brazX, L.deckTopY - 0.015 * S, brazZ);
        const fl = makeMesh(`orrery_brazier_flame_${side}`, flameGemGeo, matGlow);
        fl.position.set(sx * brazX, L.deckTopY + 0.66 * S, brazZ);
        fl.scale.set(0.85, 1.3, 0.85);
        animGroup.add(br, fl);
    }
    brazierStandGeo.dispose(); flameGemGeo.dispose();

    // Rear Celestial Manifold (back-3/4 visual anchor)
    const rearManifoldZ = -L.rPlinthTop * 0.56;
    const rearManifold = makeMesh('orrery_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.42 * S, 0.04 * S, 2, 2.4, 0.88)), matStoneDark);
    rearManifold.position.set(0, L.deckTopY + 0.15 * S, rearManifoldZ);
    const rearCoreCap = makeMesh('orrery_rear_manifold_lens', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, 0.08 * S], [0, 0.11 * S]], 12), matGlow);
    rearCoreCap.position.set(0, L.deckTopY + 0.31 * S, rearManifoldZ);
    animGroup.add(rearManifold, rearCoreCap);

    // 6. Hero Asymmetric Reliquary Lectern & Leyline Crystal Pylon (structure knob: hasSideReliquary)
    if (hasSideReliquary) {
        // Right-front Star-Grimoire Lectern (strictly inside plinth)
        const lecX = -L.rPlinthTop * 0.34;
        const lecZ = L.rPlinthTop * 0.62;
        const lecBase = markNamedPart(makeMesh('orrery_lectern_pedestal', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.09 * S], [0.10 * S, 0.22 * S],
            [0.08 * S, 0.76 * S], [0.16 * S, 0.86 * S], [0, 0.86 * S]
        ], 10), matStone));
        lecBase.position.set(lecX, L.deckTopY - 0.015 * S, lecZ);
        const lecDesk = makeMesh('orrery_lectern_desk', makeRoundedBox(0.52 * S, 0.06 * S, 0.38 * S, 0.018 * S, 2, 2.5), matBrassStatic);
        lecDesk.position.set(lecX, L.deckTopY + 0.86 * S, lecZ);
        lecDesk.rotation.x = 0.42;
        const tomeCover = makeMesh('orrery_grimoire_cover', makeRoundedBox(0.42 * S, 0.05 * S, 0.30 * S, 0.012 * S, 1, 2.5), matWood);
        tomeCover.position.set(lecX, L.deckTopY + 0.905 * S, lecZ + 0.02 * S);
        tomeCover.rotation.x = 0.42;
        animGroup.add(lecBase, lecDesk, tomeCover);

        const pageMat = makeCanvasDecal('mat_orrery_tome_pages', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F7EEDB';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 4;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, 8); ctx2d.lineTo(w * 0.5, h - 8); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 3;
            ctx2d.beginPath(); ctx2d.arc(w * 0.25, h * 0.45, w * 0.14, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.fillStyle = '#5A3A22';
            ctx2d.font = 'bold 20px sans-serif';
            ctx2d.fillText('ASTRAL GATE', w * 0.56, h * 0.32, w * 0.38);
            for (let li = 0; li < 4; li++) {
                ctx2d.fillRect(w * 0.56, h * (0.44 + li * 0.11), w * 0.34, 5);
            }
        }, { width: 256, height: 256, roughness: 0.65, metalness: 0.02 });
        mountSurfaceDecal('orrery_grimoire_pages', tomeCover, pageMat, [0.38 * S, 0.26 * S], {
            face: '+y', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Left-rear Crystal Leyline Conduit Pylon bridged to left pier
        const pylX = L.rPlinthTop * 0.64;
        const pylZ = -L.rPlinthTop * 0.44;
        const pylBase = markNamedPart(makeMesh('orrery_leyline_pylon_base', makeRoundedBox(0.46 * S, 0.92 * S, 0.46 * S, 0.04 * S, 2, 2.4, 0.80), matStoneDark));
        pylBase.position.set(pylX, L.deckTopY - 0.015 * S + 0.46 * S, pylZ);
        const pylCollar = makeMesh('orrery_leyline_pylon_collar', makeRoundedBox(0.42 * S, 0.12 * S, 0.42 * S, 0.025 * S, 2, 2.5), matBrassStatic);
        pylCollar.position.set(pylX, L.deckTopY + 0.88 * S, pylZ);
        const pylCrystal = markNamedPart(makeMesh('orrery_leyline_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.20 * S, 0))), matCrystal));
        pylCrystal.position.set(pylX, L.deckTopY + 1.32 * S, pylZ);
        pylCrystal.scale.set(0.75, 1.85, 0.75);
        const pylCore = makeMesh('orrery_leyline_core', makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)), matGlow);
        pylCore.position.set(pylX, L.deckTopY + 1.32 * S, pylZ);
        pylCore.scale.set(0.65, 1.45, 0.65);
        animGroup.add(pylBase, pylCollar, pylCrystal, pylCore);

        makeStrutBetween('orrery_leyline_conduit', [pylX, L.deckTopY + 0.62 * S, pylZ], [L.pierX, L.deckTopY + 0.62 * S, -0.18 * S], 0.042 * S, matBrassStatic, {
            parent: animGroup, embed: 0.04 * S
        });
    }

    // 7. Standard Sockets & Walkable Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.rPlinthLow * 0.88], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthLow, plinthTop], { name: 'col_orrery_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierGroups[0], { name: 'col_orrery_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierGroups[1], { name: 'col_orrery_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crownGroup, { name: 'col_orrery_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}