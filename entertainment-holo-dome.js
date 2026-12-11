// Asset: entertainment_holo_dome | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 24-34m Entertainment Holo Dome landmark with layered geodesic ribs, recessed entry vestibule, 512px marquee, and asymmetric broadcast mast.

export const meta = {
    id: 'entertainment_holo_dome',
    name: 'Entertainment Holo Dome',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'holo_arena'],
    sceneTags: ['landmark', 'entertainment', 'holo', 'dome', 'arena', 'city', 'architecture', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_cyan', options: ['pearl_cyan', 'obsidian_magenta', 'gilded_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.18, step: 0.04 },
        ribCount: { type: 'select', group: 'structure', default: '8', options: ['6', '8', '10'] },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pearl Cyan Holo Dome', values: { colorway: 'pearl_cyan', accentColor: '', spireRatio: 1.0, ribCount: '8', hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Gilded Civic Dome', values: { colorway: 'gilded_amber', accentColor: '', spireRatio: 0.9, ribCount: '6', hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Festival Arena', values: { colorway: 'pearl_cyan', accentColor: '', spireRatio: 1.16, ribCount: '10', hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Obsidian Night Show', values: { colorway: 'obsidian_magenta', accentColor: '#FF3B6B', spireRatio: 1.04, ribCount: '8', hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Cyber Dome', values: { colorway: 'obsidian_magenta', accentColor: '#00E5FF', spireRatio: 1.12, ribCount: '6', hasFloodlights: true, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['holo_ticket_kiosk', 'cyber_plaza_fountain', 'neon_skyway_bridge', 'concert_drone_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_cyan', 'obsidian_magenta', 'gilded_amber'], 'pearl_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.18, 1.0);
    const ribCountStr = pick(String(options.ribCount ?? '8'), ['6', '8', '10'], '8');
    const ribCount = Number(ribCountStr);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, ribCount: ribCountStr, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        pearl_cyan: { primary: '#E8EDF4', baseDark: '#3A414A', trim: '#B8C4D0', darkMetal: '#2A303A', glass: '#8FD3F4', glow: '#00E5FF' },
        obsidian_magenta: { primary: '#323846', baseDark: '#1E222B', trim: '#B8C4D0', darkMetal: '#232833', glass: '#7FA8D9', glow: '#FF3B6B' },
        gilded_amber: { primary: '#EAE2D3', baseDark: '#47403B', trim: '#D4A24C', darkMetal: '#342E2A', glass: '#9CD5E8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthStepH = 0.65 * S;
    const plinth1H = 1.45 * S;
    const plinthTopY = plinthStepH + plinth1H - 0.04 * S;
    const drumH = 3.20 * S;
    const drumTopY = plinthTopY + drumH - 0.04 * S;
    const domeH = 11.40 * S;
    const domeTopY = drumTopY + domeH - 0.10 * S;
    const spireH = 9.40 * S * spireRatio;
    const spireTopY = domeTopY + spireH;

    const L = strictLayout({
        S, spireRatio, ribCount, hasFloodlights,
        plazaW: 20.6 * S, plinthStepH,
        plinth1W: 19.0 * S, plinth1H, plinthTopY,
        rDrum: 8.35 * S, drumH, drumTopY,
        rDome: 7.55 * S, domeH, domeTopY,
        rOculus: 2.55 * S,
        spireW: 2.35 * S, spireH, spireTopY,
        rHalo: 3.85 * S,
        relayX: 7.85 * S, relayZ: -1.65 * S, relayH: 13.8 * S * spireRatio,
        relayTopY: plinthTopY + 13.8 * S * spireRatio
    });

    const matPrimary = makeMat('mat_dome_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBaseDark = makeMat('mat_dome_base_dark', 'stone_mineral', {
        color: pal.baseDark, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_dome_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matDarkMetal = makeMat('mat_dome_dark_metal', 'secondary_trim', {
        color: pal.darkMetal, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGlass = makeMat('mat_dome_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_dome_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dome_primary) matByName.mat_dome_primary.color.set(p.primary);
        if (matByName.mat_dome_base_dark) matByName.mat_dome_base_dark.color.set(p.baseDark);
        if (matByName.mat_dome_trim) matByName.mat_dome_trim.color.set(p.trim);
        if (matByName.mat_dome_dark_metal) matByName.mat_dome_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_dome_glass) matByName.mat_dome_glass.color.set(p.glass);
        if (matByName.mat_dome_emissive) {
            matByName.mat_dome_emissive.color.set(g);
            setDayEmissive(matByName.mat_dome_emissive, g, 0.35);
            setNightEmissive(matByName.mat_dome_emissive, g, 1.65);
        }
        if (matByName.mat_dome_marquee) {
            setDayEmissive(matByName.mat_dome_marquee, g, 0.28);
            setNightEmissive(matByName.mat_dome_marquee, g, 1.35);
        }
        if (matByName.mat_dome_rear_plaque) {
            setDayEmissive(matByName.mat_dome_rear_plaque, g, 0.22);
            setNightEmissive(matByName.mat_dome_rear_plaque, g, 1.15);
        }
    });

    // 1. Stepped Plaza Plinth & Circular Podium Drum
    const plazaStep = markNamedPart(makeMesh('dome_plaza_step', makeRoundedBox(L.plazaW, L.plinthStepH, L.plazaW, 0.14 * S, 1, 2.5), matBaseDark));
    plazaStep.position.set(0, L.plinthStepH * 0.5, 0);
    animGroup.add(plazaStep);

    const plinth1 = markNamedPart(makeMesh('dome_plaza_plinth', makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1W, 0.18 * S, 2, 2.5), matPrimary));
    plinth1.position.set(0, L.plinthStepH + L.plinth1H * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth1);

    const plinthCornice = makeMesh('dome_plaza_cornice', makeRoundedBox(L.plinth1W + 0.36 * S, 0.26 * S, L.plinth1W + 0.36 * S, 0.06 * S, 1, 2.5), matTrim);
    plinthCornice.position.set(0, L.plinthTopY - 0.12 * S, 0);
    animGroup.add(plinthCornice);

    const radialSeg = lodSeg(24, 14);
    const drumProfile = [
        [0, 0], [L.rDrum + 0.28 * S, 0], [L.rDrum + 0.28 * S, 0.32 * S],
        [L.rDrum, 0.55 * S], [L.rDrum - 0.18 * S, L.drumH - 0.36 * S],
        [L.rDrum + 0.22 * S, L.drumH - 0.14 * S], [L.rDrum + 0.22 * S, L.drumH], [0, L.drumH]
    ];
    const podiumDrum = markNamedPart(makeMesh('dome_podium_drum', bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, radialSeg)), matPrimary));
    podiumDrum.position.set(0, L.plinthTopY - 0.04 * S, 0);
    animGroup.add(podiumDrum);

    const drumCollarProfile = [
        [L.rDrum - 0.40 * S, 0], [L.rDrum + 0.42 * S, 0],
        [L.rDrum + 0.48 * S, 0.22 * S], [L.rDrum + 0.32 * S, 0.48 * S],
        [L.rDrum - 0.40 * S, 0.48 * S], [L.rDrum - 0.40 * S, 0]
    ];
    const drumCollar = makeMesh('dome_podium_collar', makeLatheProfile(drumCollarProfile, radialSeg), matTrim);
    drumCollar.position.set(0, L.drumTopY - 0.38 * S, 0);
    animGroup.add(drumCollar);

    // 2. Front Grand Entrance Pavilion (+Z, Recessed Vestibule + 512px Marquee)
    for (let si = 0; si < 3; si++) {
        const sw = (6.4 - si * 0.55) * S;
        const sh = 0.48 * S;
        const sd = (1.65 - si * 0.36) * S;
        const step = makeMesh(`dome_entry_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.05 * S, 1, 2.5), si % 2 === 0 ? matBaseDark : matPrimary);
        step.position.set(0, L.plinthStepH + sh * (si + 0.5) - 0.04 * S, L.plinth1W * 0.5 + 0.22 * S - si * 0.32 * S);
        animGroup.add(step);
    }

    const entryPortal = markNamedPart(makeMesh('dome_entry_vestibule', makeRecessedPanel(4.6 * S, 3.0 * S, 1.25 * S, 0.42 * S, 0.68 * S, 0.06 * S), matDarkMetal));
    entryPortal.position.set(0, L.plinthTopY + 1.46 * S, L.rDrum + 0.35 * S);
    animGroup.add(entryPortal);

    const entryGlowStrip = makeMesh('dome_entry_glow_band', makeRoundedBox(3.55 * S, 0.22 * S, 0.14 * S, 0.04 * S, 1, 2.5), matGlow, false);
    entryGlowStrip.position.set(0, L.plinthTopY + 2.66 * S, L.rDrum + 0.72 * S);
    animGroup.add(entryGlowStrip);

    const entryPierGeo = makeRoundedBox(0.82 * S, 3.55 * S, 1.35 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pier = makeMesh(`dome_entry_pier_${sx > 0 ? 'l' : 'r'}`, entryPierGeo, matPrimary);
        pier.position.set(sx * 2.75 * S, L.plinthTopY + 1.72 * S, L.rDrum + 0.48 * S);
        animGroup.add(pier);
    }
    entryPierGeo.dispose();

    const entryCanopy = markNamedPart(makeMesh('dome_entry_canopy', makeRoundedBox(6.8 * S, 1.35 * S, 2.55 * S, 0.12 * S, 2, 2.5), matDarkMetal));
    entryCanopy.position.set(0, L.plinthTopY + 3.92 * S, L.rDrum + 1.05 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`dome_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
            [sx * 2.65 * S, L.plinthTopY + 3.15 * S, L.rDrum + 0.55 * S],
            [sx * 2.85 * S, L.plinthTopY + 3.72 * S, L.rDrum + 1.85 * S],
            [0.14 * S, 0.12 * S], matTrim, { embed: 0.08 * S, parent: animGroup });
    }

    const matMarquee = makeCanvasDecal('mat_dome_marquee', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#141923', primaryColor: pal.trim, accentColor: glowHex });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HOLO DOME · LIVE', w * 0.5, h * 0.52, w - 72);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('dome_marquee_sign', entryCanopy, matMarquee, [5.6 * S, 1.05 * S], {
        face: '+z', surfaceOffset: 0.020 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Back-3/4 Service Manifold & Heat Exchangers (-Z Rear Detail)
    const rearManifold = markNamedPart(makeMesh('dome_rear_manifold', makeRecessedPanel(4.2 * S, 2.5 * S, 1.15 * S, 0.36 * S, 0.48 * S, 0.06 * S, { face: '-z' }), matDarkMetal));
    rearManifold.position.set(0, L.plinthTopY + 1.25 * S, -(L.rDrum + 0.24 * S));
    animGroup.add(rearManifold);

    const rearBalcony = makeMesh('dome_rear_balcony', makeRoundedBox(5.2 * S, 0.36 * S, 1.55 * S, 0.06 * S, 1, 2.5), matTrim);
    rearBalcony.position.set(0, L.plinthTopY + 2.75 * S, -(L.rDrum + 0.38 * S));
    animGroup.add(rearBalcony);

    const stackGeo = makeRoundedBox(0.86 * S, 4.4 * S, 0.86 * S, 0.14 * S, 1, 2.5);
    const stackCapGeo = makeRoundedBox(1.06 * S, 0.32 * S, 1.06 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const stack = makeMesh(`dome_rear_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matBaseDark);
        stack.position.set(sx * 2.55 * S, L.plinthTopY + 2.15 * S, -(L.rDrum + 0.18 * S));
        animGroup.add(stack);
        const cap = makeMesh(`dome_rear_stack_cap_${sx > 0 ? 'l' : 'r'}`, stackCapGeo, matTrim);
        cap.position.set(sx * 2.55 * S, L.plinthTopY + 4.35 * S, -(L.rDrum + 0.18 * S));
        animGroup.add(cap);
    }
    stackGeo.dispose(); stackCapGeo.dispose();

    const matRearPlaque = makeCanvasDecal('mat_dome_rear_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1B202C', primaryColor: pal.trim, accentColor: glowHex });
        ctx2d.fillStyle = '#E8EDF4';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SECTOR 09 · CORE', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('dome_rear_plaque_sign', rearManifold, matRearPlaque, [3.0 * S, 0.86 * S], {
        face: '-z', surfaceOffset: 0.020 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Layered Translucent Holo Glass Dome + Inner Projector Core
    const domePts = [[0, 0]];
    const domeSteps = 12;
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const ang = t * Math.PI * 0.5;
        const rx = Math.max(0.05 * S, L.rDome * Math.cos(ang));
        const ry = L.domeH * Math.sin(ang);
        domePts.push([rx, ry]);
    }
    domePts.push([0, L.domeH]);
    const glassDome = markNamedPart(makeMesh('dome_glass_shell', makeLatheProfile(domePts, radialSeg), matGlass, false));
    glassDome.position.set(0, L.drumTopY - 0.10 * S, 0);
    animGroup.add(glassDome);

    const innerStageProfile = [
        [0, 0], [3.8 * S, 0], [3.4 * S, 1.4 * S], [1.9 * S, 2.2 * S],
        [1.45 * S, 6.2 * S], [2.1 * S, 7.6 * S], [1.2 * S, 8.8 * S], [0, 8.8 * S]
    ];
    const innerStage = markNamedPart(makeMesh('dome_inner_projector_core', makeLatheProfile(innerStageProfile, lodSeg(16, 10)), matDarkMetal));
    innerStage.position.set(0, L.drumTopY - 0.05 * S, 0);
    animGroup.add(innerStage);

    const innerRingProfile = [
        [2.45 * S, 0], [3.15 * S, 0], [3.25 * S, 0.35 * S], [3.15 * S, 0.70 * S],
        [2.45 * S, 0.70 * S], [2.45 * S, 0]
    ];
    const innerCoreRing = makeMesh('dome_inner_holo_ring', makeLatheProfile(innerRingProfile, lodSeg(20, 12)), matGlow, false);
    innerCoreRing.position.set(0, L.drumTopY + 5.8 * S, 0);
    animGroup.add(innerCoreRing);

    // 5. Geodesic Exoskeletal Ribs (Controlled by ribCount) + Horizontal Compression Rings
    const ribShoeGeo = makeRoundedBox(0.95 * S, 1.35 * S, 1.15 * S, 0.10 * S, 1, 2.5);
    const ribTubeSeg = lodSeg(14, 8);
    const ribRadSeg = lodSeg(6, 5);
    for (let i = 0; i < L.ribCount; i++) {
        const theta = (i / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const ang = u * (Math.PI * 0.415);
            const rAt = (L.rDome + 0.36 * S) * Math.cos(ang);
            const yAt = L.drumTopY - 0.14 * S + (L.domeH + 0.18 * S) * Math.sin(ang);
            ribPts.push([cosT * rAt, yAt, sinT * rAt]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.34 * S, 0.28 * S, 0.22 * S], ribTubeSeg, ribRadSeg, { profile: 'rect', squareness: 0.72 });
        const ribMesh = makeMesh(`dome_geodesic_rib_${i + 1}`, ribGeo, matTrim);
        animGroup.add(ribMesh);
        ribGeo.dispose();

        const shoe = makeMesh(`dome_rib_buttress_${i + 1}`, ribShoeGeo, matDarkMetal);
        shoe.position.set(cosT * (L.rDrum - 0.10 * S), L.drumTopY - 0.35 * S, sinT * (L.rDrum - 0.10 * S));
        shoe.rotation.y = -theta + Math.PI * 0.5;
        animGroup.add(shoe);
    }
    ribShoeGeo.dispose();

    for (const [ri, frac, thick, matRing] of [[1, 0.34, 0.36 * S, matDarkMetal], [2, 0.68, 0.32 * S, matTrim]]) {
        const ang = frac * Math.PI * 0.5;
        const rRing = (L.rDome + 0.42 * S) * Math.cos(ang);
        const yRing = L.drumTopY - 0.10 * S + L.domeH * Math.sin(ang);
        const ringProfile = [
            [rRing - 0.18 * S, 0], [rRing + 0.26 * S, 0],
            [rRing + 0.30 * S, thick * 0.5], [rRing + 0.26 * S, thick],
            [rRing - 0.18 * S, thick], [rRing - 0.18 * S, 0]
        ];
        const compRing = makeMesh(`dome_compression_ring_${ri}`, makeLatheProfile(ringProfile, radialSeg), matRing);
        compRing.position.set(0, yRing - thick * 0.5, 0);
        animGroup.add(compRing);
    }

    // 6. Crown Oculus, Louvers, Central Holo-Projector Spire & Halo Ring
    const oculusProfile = [
        [L.rOculus - 0.55 * S, 0], [L.rOculus + 0.65 * S, 0],
        [L.rOculus + 0.75 * S, 0.45 * S], [L.rOculus + 0.45 * S, 0.95 * S],
        [L.rOculus - 0.55 * S, 0.95 * S], [L.rOculus - 0.55 * S, 0]
    ];
    const crownOculus = markNamedPart(makeMesh('dome_crown_oculus', makeLatheProfile(oculusProfile, radialSeg), matTrim));
    crownOculus.position.set(0, L.domeTopY - 0.58 * S, 0);
    animGroup.add(crownOculus);

    const louverGeo = makeRoundedBox(0.36 * S, 0.26 * S, L.rOculus * 1.45, 0.04 * S, 1, 2.5);
    for (let li = 0; li < 4; li++) {
        const luv = makeMesh(`dome_oculus_louver_${li + 1}`, louverGeo, matDarkMetal);
        luv.position.set(0, L.domeTopY + 0.08 * S, 0);
        luv.rotation.y = (li * Math.PI) * 0.25;
        animGroup.add(luv);
    }
    louverGeo.dispose();

    const spireBody = markNamedPart(makeMesh('dome_projector_spire', bakeConvexEdgeHighlight(makeRoundedBox(L.spireW, L.spireH, L.spireW, 0.12 * S, 2, 2.5, 0.36)), matPrimary));
    spireBody.position.set(0, L.domeTopY + L.spireH * 0.5 - 0.22 * S, 0);
    animGroup.add(spireBody);

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.spireW * 0.56) * (1 - 0.60 * t) + 0.08 * S,
        L.domeTopY + 0.85 * S, L.spireTopY - 1.15 * S,
        { turns: 1.5, samples: 28, thickness: 0.12 * S, width: 0.28 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('dome_spire_helical_conduit', ribbonGeo, matTrim)));
    ribbonGeo.dispose();

    const finGeo = makeRoundedBox(0.26 * S, L.spireH * 0.58, 0.95 * S, 0.05 * S, 1, 2.5, 0.45);
    for (const [fi, fx, fz, ry] of [
        [1, 0, L.spireW * 0.44, 0],
        [2, 0, -L.spireW * 0.44, Math.PI],
        [3, L.spireW * 0.44, 0, Math.PI * 0.5],
        [4, -L.spireW * 0.44, 0, -Math.PI * 0.5]
    ]) {
        const fin = makeMesh(`dome_spire_fin_${fi}`, finGeo, matDarkMetal);
        fin.position.set(fx, L.domeTopY + L.spireH * 0.34, fz);
        fin.rotation.y = ry;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const collarGeo = makeRoundedBox(1, 0.28 * S, 1, 0.05 * S, 1, 2.5);
    for (let ci = 1; ci <= 3; ci++) {
        const t = ci * 0.24;
        const cw = L.spireW * (1 - 0.60 * t) + 0.32 * S;
        const col = makeMesh(`dome_spire_collar_${ci}`, collarGeo, matTrim);
        col.scale.set(cw, 1, cw);
        col.position.set(0, L.domeTopY + L.spireH * t, 0);
        animGroup.add(col);
    }
    collarGeo.dispose();

    const haloY = L.domeTopY + L.spireH * 0.64;
    const haloProfile = [
        [L.rHalo - 0.22 * S, 0], [L.rHalo + 0.22 * S, 0],
        [L.rHalo + 0.26 * S, 0.16 * S], [L.rHalo + 0.22 * S, 0.32 * S],
        [L.rHalo - 0.22 * S, 0.32 * S], [L.rHalo - 0.22 * S, 0]
    ];
    const holoHalo = markNamedPart(makeMesh('dome_holo_halo_ring', makeLatheProfile(haloProfile, radialSeg), matGlow, false));
    holoHalo.position.set(0, haloY - 0.16 * S, 0);
    animGroup.add(holoHalo);

    for (let hi = 0; hi < 4; hi++) {
        const ang = hi * Math.PI * 0.5 + Math.PI * 0.25;
        makeStrutBetween(`dome_halo_strut_${hi + 1}`,
            [Math.cos(ang) * (L.spireW * 0.26), haloY - 0.72 * S, Math.sin(ang) * (L.spireW * 0.26)],
            [Math.cos(ang) * (L.rHalo - 0.14 * S), haloY, Math.sin(ang) * (L.rHalo - 0.14 * S)],
            [0.10 * S, 0.08 * S], matTrim, { embed: 0.06 * S, parent: animGroup });
    }

    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.48 * S, 0)));
    const spireBeacon = markNamedPart(makeMesh('dome_spire_beacon', beaconGeo, matGlow, false));
    spireBeacon.position.set(0, L.spireTopY + 0.28 * S, 0);
    animGroup.add(spireBeacon);
    beaconGeo.dispose();

    // 7. Macro Hero Asymmetry: Cantilevered Broadcast & Holo-Relay Mast (+X Side)
    const relayMast = markNamedPart(makeMesh('dome_relay_mast', makeRoundedBox(1.05 * S, L.relayH, 1.05 * S, 0.12 * S, 1, 2.5, 0.48), matDarkMetal));
    relayMast.position.set(L.relayX, L.plinthTopY + L.relayH * 0.5 - 0.06 * S, L.relayZ);
    animGroup.add(relayMast);

    const relayCollar = makeMesh('dome_relay_collar', makeRoundedBox(1.42 * S, 0.48 * S, 1.42 * S, 0.08 * S, 1, 2.5), matTrim);
    relayCollar.position.set(L.relayX, L.plinthTopY + L.relayH * 0.62, L.relayZ);
    animGroup.add(relayCollar);

    makeStrutBetween('dome_relay_bridge_strut',
        [L.rDrum - 0.45 * S, L.drumTopY - 0.65 * S, L.relayZ * 0.85],
        [L.relayX, L.drumTopY - 0.35 * S, L.relayZ],
        [0.24 * S, 0.20 * S], matTrim, { embed: 0.12 * S, parent: animGroup });

    const dishProfile = [
        [0, 0], [0.24 * S, 0], [1.15 * S, 0.55 * S], [1.25 * S, 0.68 * S],
        [1.08 * S, 0.72 * S], [0.20 * S, 0.18 * S], [0, 0.18 * S]
    ];
    const relayDish = markNamedPart(makeMesh('dome_relay_dish', makeLatheProfile(dishProfile, lodSeg(14, 10)), matTrim));
    relayDish.position.set(L.relayX + 0.25 * S, L.relayTopY - 1.15 * S, L.relayZ + 0.35 * S);
    relayDish.rotation.set(0.75, 0.45, -0.35);
    animGroup.add(relayDish);

    const relayBeacon = makeMesh('dome_relay_beacon', new THREE.SphereGeometry(0.28 * S, 10, 8), matGlow, false);
    relayBeacon.position.set(L.relayX, L.relayTopY + 0.18 * S, L.relayZ);
    animGroup.add(relayBeacon);

    // 8. Plaza Perimeter Bollards & Optional Holo-Floodlight Pylons
    const bollardGeo = makeRoundedBox(0.54 * S, 1.15 * S, 0.54 * S, 0.08 * S, 1, 2.5);
    for (const [bi, bx, bz] of [[1, -0.58, 0.88], [2, 0.58, 0.88], [3, -0.58, -0.88], [4, 0.58, -0.88]]) {
        const bol = makeMesh(`dome_plaza_bollard_${bi}`, bollardGeo, matTrim);
        placeOnPlinth(bol, plinth1, { xRatio: bx, zRatio: bz, margin: 0.45 * S, embed: 0.05 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    if (L.hasFloodlights) {
        const pylonGeo = makeRoundedBox(0.72 * S, 2.45 * S, 0.72 * S, 0.10 * S, 1, 2.5, 0.72);
        const headGeo = makeRoundedBox(0.86 * S, 0.56 * S, 0.96 * S, 0.08 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.28 * S, 10, 8);
        for (const [pi, px, pz] of [[1, -0.86, 0.86], [2, 0.86, 0.86], [3, -0.86, -0.86], [4, 0.86, -0.86]]) {
            const pylon = makeMesh(`dome_flood_pylon_${pi}`, pylonGeo, matDarkMetal);
            placeOnPlinth(pylon, plinth1, { xRatio: px, zRatio: pz, margin: 0.35 * S, embed: 0.06 * S });
            animGroup.add(pylon);

            const head = makeMesh(`dome_flood_head_${pi}`, headGeo, matTrim);
            head.position.set(pylon.position.x, pylon.position.y + 1.32 * S, pylon.position.z);
            head.lookAt(0, L.domeTopY * 0.85, 0);
            animGroup.add(head);

            const lens = makeMesh(`dome_flood_lens_${pi}`, lensGeo, matGlow, false);
            lens.position.set(pylon.position.x * 0.95, pylon.position.y + 1.48 * S, pylon.position.z * 0.95);
            animGroup.add(lens);
        }
        pylonGeo.dispose(); headGeo.dispose(); lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rDrum + 2.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.spireTopY + 0.65 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', animGroup, [L.relayX, L.relayTopY + 0.45 * S, L.relayZ], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plazaStep, plinth1, podiumDrum], { name: 'col_holo_dome_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([glassDome, crownOculus], { name: 'col_holo_dome_shell', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([spireBody], { name: 'col_holo_dome_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}