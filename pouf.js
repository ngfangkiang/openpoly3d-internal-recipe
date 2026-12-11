// Asset: pouf | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama
// Sculpted channel-tufted artisan pouf with configurable base, leather handle, and optional serving tray.

export const meta = {
    id: 'pouf',
    name: 'Artisan Upholstered Pouf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'footrest', 'surface_placement'],
    sceneTags: ['pouf', 'ottoman', 'seating', 'lounge', 'interior', 'furniture', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_velvet', options: ['terracotta_velvet', 'sage_boucle', 'indigo_knit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        diameter: { type: 'number', group: 'proportion', default: 0.62, min: 0.50, max: 0.78, step: 0.04 },
        baseStyle: { type: 'select', group: 'structure', default: 'turned_legs', options: ['turned_legs', 'brass_plinth', 'floor_cushion'] },
        hasServingTray: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Velvet Pouf',
            values: { colorway: 'terracotta_velvet', accentColor: '', diameter: 0.62, baseStyle: 'turned_legs', hasServingTray: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Floor Cushion',
            values: { colorway: 'sage_boucle', accentColor: '', diameter: 0.50, baseStyle: 'floor_cushion', hasServingTray: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Ottoman & Tray',
            values: { colorway: 'indigo_knit', accentColor: '', diameter: 0.78, baseStyle: 'brass_plinth', hasServingTray: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Lounge Pouf',
            values: { colorway: 'terracotta_velvet', accentColor: '#FF9E2C', diameter: 0.66, baseStyle: 'brass_plinth', hasServingTray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sage Boucle Tea Ottoman',
            values: { colorway: 'sage_boucle', accentColor: '#D4A24C', diameter: 0.70, baseStyle: 'turned_legs', hasServingTray: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lounge_armchair', 'accent_side_table', 'woven_area_rug', 'floor_reading_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_velvet', 'sage_boucle', 'indigo_knit'], 'terracotta_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const diameter = clamp(options.diameter, 0.50, 0.78, 0.62);
    const baseStyle = pick(options.baseStyle, ['turned_legs', 'brass_plinth', 'floor_cushion'], 'turned_legs');
    const hasServingTray = Boolean(options.hasServingTray);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, diameter, baseStyle, hasServingTray, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_velvet: { fabric: '#C4644A', fabricDeep: '#9E4B36', leather: '#6B4226', wood: '#7D512D', brass: '#D4A24C', ceramic: '#F4EDE1', glow: '#FF9E2C' },
        sage_boucle: { fabric: '#7A967E', fabricDeep: '#5D7761', leather: '#8C6239', wood: '#B88D5E', brass: '#CFA356', ceramic: '#FFF6E5', glow: '#FFD07B' },
        indigo_knit: { fabric: '#39557A', fabricDeep: '#2A405E', leather: '#5A3A22', wood: '#664226', brass: '#C8A45D', ceramic: '#E8EFF5', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseLift = baseStyle === 'turned_legs' ? 0.115 : baseStyle === 'brass_plinth' ? 0.068 : 0.032;
    const baseSeatH = baseStyle === 'floor_cushion' ? 0.43 : 0.445;

    const L = strictLayout({
        S,
        rPouf: (diameter * 0.5) * S,
        seatH: baseSeatH * S,
        baseH: baseLift * S,
        bodyH: (baseSeatH - baseLift) * S,
        pleatCount: 12,
        rPleat: 0.028 * S,
        rWelt: 0.011 * S,
        rTuft: 0.034 * S,
        apronH: 0.034 * S,
        rTray: Math.min(diameter * 0.34, 0.24) * S,
        trayH: 0.036 * S,
        trayFloorY: (baseSeatH + 0.012) * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const bodyBotY = L.baseH;
    const bodyTopY = L.seatH;
    const bodyMidY = bodyBotY + L.bodyH * 0.52;

    const matFabric = makeMat('mat_pouf_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matFabricDeep = makeMat('mat_pouf_fabric_deep', 'cloth_accent', {
        color: pal.fabricDeep, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_pouf_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matWood = makeMat('mat_pouf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pouf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_pouf_rubber', 'secondary_trim', {
        color: '#2B2E33', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCeramic = makeMat('mat_pouf_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matGlass = makeMat('mat_pouf_glass', 'glass_clear', {
        color: '#DCEEF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pouf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_pouf_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#52321C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6E5C6';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER', w * 0.5, h * 0.40, w - 44);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('HANDCRAFTED', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_velvet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pouf_fabric) matByName.mat_pouf_fabric.color.set(p.fabric);
        if (matByName.mat_pouf_fabric_deep) matByName.mat_pouf_fabric_deep.color.set(p.fabricDeep);
        if (matByName.mat_pouf_leather) matByName.mat_pouf_leather.color.set(p.leather);
        if (matByName.mat_pouf_wood) matByName.mat_pouf_wood.color.set(p.wood);
        if (matByName.mat_pouf_brass) matByName.mat_pouf_brass.color.set(p.brass);
        if (matByName.mat_pouf_ceramic) matByName.mat_pouf_ceramic.color.set(p.ceramic);
        if (matByName.mat_pouf_glow) {
            matByName.mat_pouf_glow.color.set(g);
            setDayEmissive(matByName.mat_pouf_glow, g, 0.18);
            setNightEmissive(matByName.mat_pouf_glow, g, 1.45);
        }
    });

    // 1. Primary Mass: Sculpted Barrel-Curved Upholstered Cushion Body with Top Tuft Dimple
    const rDrum = L.rPouf;
    const drumProfile = [
        [0, bodyBotY],
        [rDrum * 0.80, bodyBotY],
        [rDrum * 0.91, bodyBotY + L.bodyH * 0.07],
        [rDrum * 0.985, bodyBotY + L.bodyH * 0.24],
        [rDrum * 1.00, bodyBotY + L.bodyH * 0.50],
        [rDrum * 0.975, bodyBotY + L.bodyH * 0.78],
        [rDrum * 0.90, bodyBotY + L.bodyH * 0.92],
        [rDrum * 0.74, bodyTopY + 0.008 * S],
        [rDrum * 0.42, bodyTopY + 0.004 * S],
        [rDrum * 0.16, bodyTopY - 0.016 * S],
        [0, bodyTopY - 0.022 * S]
    ];
    const bodyMesh = markNamedPart(makeMesh('pouf_cushion_body', makeLatheProfile(drumProfile, lodSeg(28, 16)), matFabric));
    animGroup.add(bodyMesh);

    // 2. Secondary Mass: 12 Sculpted Vertical Channel-Tufted Bolster Ribs
    const pleatSegT = lodSeg(10, 6);
    const pleatSegR = lodSeg(8, 6);
    for (let i = 0; i < L.pleatCount; i++) {
        const ang = (i / L.pleatCount) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [
            [c * (rDrum * 0.86), bodyBotY + L.bodyH * 0.06, s * (rDrum * 0.86)],
            [c * (rDrum * 0.975), bodyBotY + L.bodyH * 0.26, s * (rDrum * 0.975)],
            [c * (rDrum * 0.995), bodyBotY + L.bodyH * 0.50, s * (rDrum * 0.995)],
            [c * (rDrum * 0.965), bodyBotY + L.bodyH * 0.76, s * (rDrum * 0.965)],
            [c * (rDrum * 0.86), bodyBotY + L.bodyH * 0.92, s * (rDrum * 0.86)]
        ];
        const radii = [L.rPleat * 0.55, L.rPleat * 0.96, L.rPleat * 1.05, L.rPleat * 0.94, L.rPleat * 0.55];
        const pleatGeo = makeTaperedTube(pts, radii, pleatSegT, pleatSegR, { normalHint: [c, 0, s], aspect: 0.72 });
        const pleatMat = i % 2 === 0 ? matFabric : matFabricDeep;
        const pleatMesh = makeMesh(`pouf_channel_pleat_${i + 1}`, pleatGeo, pleatMat);
        animGroup.add(pleatMesh);
    }

    // 3. Contrast Leather Piping Welts (Top & Bottom Seams)
    const weltSeg = lodSeg(28, 16);
    const topWeltPts = [];
    const botWeltPts = [];
    for (let i = 0; i < weltSeg; i++) {
        const a = (i / weltSeg) * Math.PI * 2;
        topWeltPts.push([Math.cos(a) * (rDrum * 0.89), bodyBotY + L.bodyH * 0.93, Math.sin(a) * (rDrum * 0.89)]);
        botWeltPts.push([Math.cos(a) * (rDrum * 0.89), bodyBotY + L.bodyH * 0.06, Math.sin(a) * (rDrum * 0.89)]);
    }
    const topWelt = markNamedPart(makeMesh('pouf_piping_top', makeTaperedTube(topWeltPts, L.rWelt, weltSeg, 8, { closed: true }), matLeather));
    const botWelt = markNamedPart(makeMesh('pouf_piping_bottom', makeTaperedTube(botWeltPts, L.rWelt, weltSeg, 8, { closed: true }), matLeather));
    animGroup.add(topWelt, botWelt);

    // 4. Center Button Tuft & Radiating Stitch Creases (Top-Down Hero Detail)
    const tuftCollarGeo = makeLatheProfile([
        [0, bodyTopY - 0.024 * S],
        [L.rTuft * 1.25, bodyTopY - 0.022 * S],
        [L.rTuft * 1.18, bodyTopY - 0.010 * S],
        [0, bodyTopY - 0.010 * S]
    ], 14);
    const tuftCollar = makeMesh('pouf_tuft_collar', tuftCollarGeo, matFabricDeep);
    const tuftBtnGeo = makeLatheProfile([
        [0, bodyTopY - 0.014 * S],
        [L.rTuft * 0.92, bodyTopY - 0.014 * S],
        [L.rTuft, bodyTopY - 0.004 * S],
        [L.rTuft * 0.80, bodyTopY + 0.008 * S],
        [0, bodyTopY + 0.011 * S]
    ], 16);
    const tuftBtn = markNamedPart(makeMesh('pouf_center_tuft_button', tuftBtnGeo, matLeather));
    animGroup.add(tuftCollar, tuftBtn);

    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(a), s = Math.sin(a);
        const stitchPts = [
            [c * (L.rTuft * 0.85), bodyTopY - 0.014 * S, s * (L.rTuft * 0.85)],
            [c * (rDrum * 0.44), bodyTopY + 0.003 * S, s * (rDrum * 0.44)],
            [c * (rDrum * 0.85), bodyBotY + L.bodyH * 0.935, s * (rDrum * 0.85)]
        ];
        const stitch = makeMesh(`pouf_top_seam_${i + 1}`, makeTaperedTube(stitchPts, 0.0045 * S, 8, 6), matFabricDeep);
        animGroup.add(stitch);
    }

    // 5. Base Structure (Configurable via baseStyle knob)
    const glowRingPts = [];
    const rGlowRing = baseStyle === 'brass_plinth' ? rDrum * 0.72 : rDrum * 0.66;
    const glowRingY = baseStyle === 'floor_cushion' ? L.baseH + 0.005 * S : L.baseH - 0.006 * S;
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        glowRingPts.push([Math.cos(a) * rGlowRing, glowRingY, Math.sin(a) * rGlowRing]);
    }
    const underGlow = makeMesh('pouf_ambient_underglow', makeTaperedTube(glowRingPts, 0.0055 * S, 20, 6, { closed: true }), matGlow, false);
    animGroup.add(underGlow);

    if (baseStyle === 'turned_legs') {
        const apronProfile = [
            [0, L.baseH - L.apronH * 0.65],
            [rDrum * 0.76, L.baseH - L.apronH * 0.65],
            [rDrum * 0.82, L.baseH - L.apronH * 0.20],
            [rDrum * 0.82, L.baseH + 0.016 * S],
            [0, L.baseH + 0.016 * S]
        ];
        const apronMesh = markNamedPart(makeMesh('pouf_wood_apron', makeLatheProfile(apronProfile, lodSeg(24, 14)), matWood));
        animGroup.add(apronMesh);

        const legLen = L.baseH + 0.014 * S;
        const legGeo = makeLatheProfile([
            [0, 0.006 * S],
            [0.014 * S, 0.006 * S],
            [0.016 * S, 0.036 * S],
            [0.022 * S, legLen * 0.65],
            [0.028 * S, legLen],
            [0, legLen]
        ], 12);
        const ferruleGeo = makeLatheProfile([
            [0, 0.005 * S],
            [0.0155 * S, 0.005 * S],
            [0.0175 * S, 0.038 * S],
            [0, 0.038 * S]
        ], 12);
        const glideGeo = makeLatheProfile([
            [0, 0],
            [0.0145 * S, 0],
            [0.015 * S, 0.007 * S],
            [0, 0.007 * S]
        ], 10);
        const collarGeo = makeLatheProfile([
            [0, legLen - 0.026 * S],
            [0.032 * S, legLen - 0.026 * S],
            [0.034 * S, legLen - 0.012 * S],
            [0, legLen - 0.012 * S]
        ], 12);

        const rLegAnchor = rDrum * 0.64;
        const legTopPositions = [];
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const c = Math.cos(a), s = Math.sin(a);
            const splay = 0.14;
            const footX = c * (rLegAnchor + Math.sin(splay) * legLen);
            const footZ = s * (rLegAnchor + Math.sin(splay) * legLen);
            const leg = markNamedPart(makeMesh(`pouf_leg_${i + 1}`, legGeo, matWood));
            leg.position.set(footX, 0, footZ);
            leg.rotation.set(-s * splay, 0, c * splay);
            const fer = makeMesh(`pouf_leg_ferrule_${i + 1}`, ferruleGeo, matBrass);
            fer.position.set(footX, 0, footZ);
            fer.rotation.set(-s * splay, 0, c * splay);
            const glide = makeMesh(`pouf_leg_glide_${i + 1}`, glideGeo, matRubber);
            glide.position.set(footX, 0, footZ);
            const collar = makeMesh(`pouf_leg_collar_${i + 1}`, collarGeo, matBrass);
            collar.position.set(footX, 0, footZ);
            collar.rotation.set(-s * splay, 0, c * splay);
            animGroup.add(leg, fer, glide, collar);
            legTopPositions.push([c * (rLegAnchor + 0.012 * S), L.baseH * 0.56, s * (rLegAnchor + 0.012 * S)]);
        }
        makeStrutBetween('pouf_stretcher_diag_a', legTopPositions[0], legTopPositions[2], 0.012 * S, matWood, { parent: animGroup, embed: 0.014 * S });
        makeStrutBetween('pouf_stretcher_diag_b', legTopPositions[1], legTopPositions[3], 0.012 * S, matWood, { parent: animGroup, embed: 0.014 * S });
        legGeo.dispose(); ferruleGeo.dispose(); glideGeo.dispose(); collarGeo.dispose();
    } else if (baseStyle === 'brass_plinth') {
        const plinthProfile = [
            [0, 0.008 * S],
            [rDrum * 0.78, 0.008 * S],
            [rDrum * 0.80, 0.016 * S],
            [rDrum * 0.80, L.baseH - 0.008 * S],
            [rDrum * 0.76, L.baseH + 0.014 * S],
            [0, L.baseH + 0.014 * S]
        ];
        const plinthMesh = markNamedPart(makeMesh('pouf_brass_plinth', makeLatheProfile(plinthProfile, lodSeg(28, 16)), matBrass));
        const subWoodMesh = makeMesh('pouf_plinth_subring', makeLatheProfile([
            [0, L.baseH - 0.012 * S],
            [rDrum * 0.84, L.baseH - 0.012 * S],
            [rDrum * 0.84, L.baseH + 0.018 * S],
            [0, L.baseH + 0.018 * S]
        ], lodSeg(24, 14)), matWood);
        animGroup.add(plinthMesh, subWoodMesh);

        const glideGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0, 0.012 * S]], 10);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const glide = makeMesh(`pouf_plinth_glide_${i + 1}`, glideGeo, matRubber);
            glide.position.set(Math.cos(a) * (rDrum * 0.68), 0, Math.sin(a) * (rDrum * 0.68));
            animGroup.add(glide);
        }
        glideGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rivet = makeMesh(`pouf_plinth_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(a) * (rDrum * 0.802), L.baseH * 0.50, Math.sin(a) * (rDrum * 0.802));
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
    } else {
        const baseDiscProfile = [
            [0, 0.016 * S],
            [rDrum * 0.82, 0.016 * S],
            [rDrum * 0.86, L.baseH + 0.008 * S],
            [rDrum * 0.84, L.baseH + 0.020 * S],
            [0, L.baseH + 0.020 * S]
        ];
        const baseDisc = markNamedPart(makeMesh('pouf_leather_base_disc', makeLatheProfile(baseDiscProfile, lodSeg(24, 14)), matLeather));
        animGroup.add(baseDisc);

        const bunGeo = makeLatheProfile([
            [0, 0.004 * S],
            [0.022 * S, 0.004 * S],
            [0.030 * S, 0.014 * S],
            [0.026 * S, 0.024 * S],
            [0, 0.024 * S]
        ], 10);
        const padGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.006 * S], [0, 0.006 * S]], 8);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const fx = Math.cos(a) * (rDrum * 0.66), fz = Math.sin(a) * (rDrum * 0.66);
            const bun = makeMesh(`pouf_bun_foot_${i + 1}`, bunGeo, matWood);
            bun.position.set(fx, 0, fz);
            const pad = makeMesh(`pouf_bun_pad_${i + 1}`, padGeo, matRubber);
            pad.position.set(fx, 0, fz);
            animGroup.add(bun, pad);
        }
        bunGeo.dispose(); padGeo.dispose();
    }

    // 6. Asymmetric Hero Accent: Stitched Leather Carry Handle (+X Flank)
    const hX = rDrum * 0.995;
    const hSpanZ = 0.082 * S;
    const handlePts = [
        [hX - 0.014 * S, bodyMidY, -hSpanZ],
        [hX + 0.024 * S, bodyMidY, -hSpanZ * 0.55],
        [hX + 0.036 * S, bodyMidY, 0],
        [hX + 0.024 * S, bodyMidY, hSpanZ * 0.55],
        [hX - 0.014 * S, bodyMidY, hSpanZ]
    ];
    const handleStrap = markNamedPart(makeMesh('pouf_carry_handle_strap', makeTaperedTube(handlePts, 0.013 * S, 12, 8, { profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0] }), matLeather));
    animGroup.add(handleStrap);

    const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'f' : 'b';
        const esc = makeMesh(`pouf_handle_escutcheon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.042 * S, 0.028 * S, 0.005 * S, 2, L.smooth)), matBrass);
        esc.position.set(hX + 0.004 * S, bodyMidY, sgn * hSpanZ);
        animGroup.add(esc);
        for (const vy of [-0.012 * S, 0.012 * S]) {
            const rivet = makeMesh(`pouf_handle_rivet_${tag}_${vy > 0 ? 't' : 'b'}`, studGeo, matBrass);
            rivet.position.set(hX + 0.016 * S, bodyMidY + vy, sgn * hSpanZ);
            animGroup.add(rivet);
        }
    }
    studGeo.dispose();

    // 7. Rear Craftsmanship Detail (-Z Back 3/4): Vertical Leather Seam, Brass Pull & Woven Maker Tag
    const seamPts = [
        [0, bodyBotY + L.bodyH * 0.09, -(rDrum * 0.90)],
        [0, bodyBotY + L.bodyH * 0.30, -(rDrum * 1.00)],
        [0, bodyBotY + L.bodyH * 0.54, -(rDrum * 1.015)],
        [0, bodyBotY + L.bodyH * 0.80, -(rDrum * 0.98)]
    ];
    const rearSeam = makeMesh('pouf_rear_leather_seam', makeTaperedTube(seamPts, 0.009 * S, 10, 6, { profile: 'strap', aspect: 1.4, normalHint: [1, 0, 0] }), matLeather);
    const zipPull = makeMesh('pouf_rear_zipper_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.5)), matBrass);
    zipPull.position.set(0, bodyBotY + L.bodyH * 0.22, -(rDrum * 1.015));
    zipPull.rotation.x = 0.16;

    const makerTab = markNamedPart(makeMesh('pouf_artisan_maker_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.040 * S, 0.024 * S, 0.005 * S, 2, L.smooth)), matLeather));
    makerTab.position.set(0, bodyMidY + 0.02 * S, -(rDrum * 1.018));
    animGroup.add(rearSeam, zipPull, makerTab);
    mountSurfaceDecal('pouf_maker_tab_decal', makerTab, matTagDecal, [0.068 * S, 0.032 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    // 8. Optional Removable Walnut Serving Tray, Glazed Teacup & Night Votive Candle
    if (hasServingTray) {
        const trayBotY = bodyTopY - 0.006 * S;
        const trayProfile = [
            [0, trayBotY],
            [L.rTray * 0.92, trayBotY],
            [L.rTray, trayBotY + 0.012 * S],
            [L.rTray, trayBotY + L.trayH],
            [L.rTray * 0.91, trayBotY + L.trayH],
            [L.rTray * 0.88, L.trayFloorY],
            [0, L.trayFloorY]
        ];
        const trayMesh = markNamedPart(makeMesh('pouf_serving_tray', makeLatheProfile(trayProfile, lodSeg(26, 16)), matWood));
        animGroup.add(trayMesh);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const thPts = [
                [sgn * (L.rTray * 0.94), trayBotY + L.trayH * 0.65, -0.042 * S],
                [sgn * (L.rTray + 0.022 * S), trayBotY + L.trayH * 0.82, -0.024 * S],
                [sgn * (L.rTray + 0.022 * S), trayBotY + L.trayH * 0.82, 0.024 * S],
                [sgn * (L.rTray * 0.94), trayBotY + L.trayH * 0.65, 0.042 * S]
            ];
            const thMesh = makeMesh(`pouf_tray_handle_${tag}`, makeTaperedTube(thPts, 0.0065 * S, 10, 6), matBrass);
            animGroup.add(thMesh);
        }

        const cupX = -L.rTray * 0.28, cupZ = 0.02 * S;
        const saucerGeo = makeLatheProfile([
            [0, L.trayFloorY - 0.002 * S],
            [0.056 * S, L.trayFloorY - 0.002 * S],
            [0.068 * S, L.trayFloorY + 0.012 * S],
            [0.062 * S, L.trayFloorY + 0.014 * S],
            [0.042 * S, L.trayFloorY + 0.006 * S],
            [0, L.trayFloorY + 0.006 * S]
        ], 16);
        const cupGeo = makeLatheProfile([
            [0, L.trayFloorY + 0.005 * S],
            [0.030 * S, L.trayFloorY + 0.005 * S],
            [0.040 * S, L.trayFloorY + 0.038 * S],
            [0.042 * S, L.trayFloorY + 0.064 * S],
            [0.036 * S, L.trayFloorY + 0.064 * S],
            [0.032 * S, L.trayFloorY + 0.016 * S],
            [0, L.trayFloorY + 0.016 * S]
        ], 16);
        const saucer = makeMesh('pouf_tray_saucer', saucerGeo, matCeramic);
        saucer.position.set(cupX, 0, cupZ);
        const teacup = markNamedPart(makeMesh('pouf_tray_teacup', cupGeo, matCeramic));
        teacup.position.set(cupX, 0, cupZ);
        const cupHandlePts = [
            [cupX - 0.034 * S, L.trayFloorY + 0.052 * S, cupZ],
            [cupX - 0.056 * S, L.trayFloorY + 0.046 * S, cupZ],
            [cupX - 0.054 * S, L.trayFloorY + 0.026 * S, cupZ],
            [cupX - 0.030 * S, L.trayFloorY + 0.020 * S, cupZ]
        ];
        const cupHandle = makeMesh('pouf_teacup_handle', makeTaperedTube(cupHandlePts, 0.0055 * S, 8, 6), matCeramic);
        animGroup.add(saucer, teacup, cupHandle);

        const votX = L.rTray * 0.34, votZ = -0.025 * S;
        const votBaseGeo = makeLatheProfile([
            [0, L.trayFloorY - 0.002 * S],
            [0.034 * S, L.trayFloorY - 0.002 * S],
            [0.036 * S, L.trayFloorY + 0.010 * S],
            [0, L.trayFloorY + 0.010 * S]
        ], 14);
        const votGlassGeo = makeLatheProfile([
            [0, L.trayFloorY + 0.008 * S],
            [0.032 * S, L.trayFloorY + 0.008 * S],
            [0.035 * S, L.trayFloorY + 0.068 * S],
            [0.031 * S, L.trayFloorY + 0.068 * S],
            [0.028 * S, L.trayFloorY + 0.014 * S],
            [0, L.trayFloorY + 0.014 * S]
        ], 14);
        const votBase = makeMesh('pouf_votive_base', votBaseGeo, matBrass);
        votBase.position.set(votX, 0, votZ);
        const votGlass = makeMesh('pouf_votive_glass', votGlassGeo, matGlass, false);
        votGlass.position.set(votX, 0, votZ);
        const votFlame = makeMesh('pouf_votive_flame', new THREE.SphereGeometry(0.013 * S, 8, 6), matGlow, false);
        votFlame.scale.set(0.75, 1.35, 0.75);
        votFlame.position.set(votX, L.trayFloorY + 0.036 * S, votZ);
        animGroup.add(votBase, votGlass, votFlame);
    }

    addSocket('seat_point', animGroup, [0, L.seatH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, hasServingTray ? L.trayFloorY : L.seatH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_pouf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}