// Asset: glacier_ice_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Modular 6.0m glacier ice arch bridge with basalt abutments, hanging icicles, and aurora lantern pylons.
// Rig: static_diorama | Grid Lock: 6.000m Z-span | PBR Roughness Ladder: 0.10–0.90

export const meta = {
    id: 'glacier_ice_bridge',
    name: 'Glacier Ice Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'bridge_span', 'tiling_surface'],
    sceneTags: ['bridge', 'glacier', 'ice', 'arctic', 'arch', 'modular', 'frost'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_glacier', options: ['arctic_glacier', 'aurora_crystal', 'nordic_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.65, step: 0.20 },
        icicleCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasLanternPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arctic Glacier Span',
            values: { colorway: 'arctic_glacier', accentColor: '', archHeight: 1.25, icicleCount: 4, hasLanternPylons: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Crevasse Crossing',
            values: { colorway: 'arctic_glacier', accentColor: '', archHeight: 0.85, icicleCount: 2, hasLanternPylons: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Frost Vault',
            values: { colorway: 'nordic_frost', accentColor: '', archHeight: 1.65, icicleCount: 6, hasLanternPylons: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Night Crossing',
            values: { colorway: 'aurora_crystal', accentColor: '#00E5FF', archHeight: 1.45, icicleCount: 5, hasLanternPylons: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Raw Ice Archway',
            values: { colorway: 'nordic_frost', accentColor: '#FF9E2C', archHeight: 1.05, icicleCount: 3, hasLanternPylons: false, nightMode: false }
        }
    },
    relatedAssets: ['arctic_ice_lantern_post', 'glacier_tunnel_portal', 'nordic_frost_guardhouse', 'snow_crawler_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, inferWorldTerrainRoleProfile,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_glacier', 'aurora_crystal', 'nordic_frost'], 'arctic_glacier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.85, 1.65, 1.25);
    const icicleCount = clampInt(options.icicleCount, 2, 6, 4);
    const hasLanternPylons = options.hasLanternPylons !== undefined ? Boolean(options.hasLanternPylons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, icicleCount, hasLanternPylons, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        arctic_glacier: {
            ice: '#7EC8E8',
            iceDeep: '#4A9BC4',
            snow: '#EEF5FB',
            rock: '#4C5868',
            iron: '#3A4350',
            brass: '#D4A24C',
            glass: '#B8ECFF',
            glow: '#00E5FF'
        },
        aurora_crystal: {
            ice: '#63B9E0',
            iceDeep: '#356E9E',
            snow: '#E6F3FA',
            rock: '#3D4859',
            iron: '#2F3846',
            brass: '#C99B58',
            glass: '#9BE8FF',
            glow: '#38F2C6'
        },
        nordic_frost: {
            ice: '#93C5DB',
            iceDeep: '#5D8AA3',
            snow: '#F2F6FA',
            rock: '#5A626E',
            iron: '#424954',
            brass: '#D9A752',
            glass: '#CBEBFF',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_glacier;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        roadW: 3.4,
        curbW: 0.44,
        deckW: 4.28,
        deckH: 0.22,
        curbH: 0.24,
        archH: archHeight,
        archSpanHalfZ: 1.92,
        deckBaseY: archHeight,
        deckTopY: archHeight + 0.22,
        curbTopY: archHeight + 0.22 + 0.24,
        abutmentD: 0.96,
        pylonH: 1.18,
        railH: 0.68,
        icicleCount,
        hasLanternPylons
    });

    const matSnow = makeMat('mat_glacier_snow', 'stone_mineral', {
        color: pal.snow,
        roughness: 0.90,
        metalness: 0.01,
        aoMode: 'cool',
        microTexture: true,
        microKind: 'stone'
    });
    const matRock = makeMat('mat_glacier_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.86,
        metalness: 0.04,
        aoMode: 'cool',
        microTexture: true,
        microKind: 'stone'
    });
    const matIce = makeMat('mat_glacier_ice', 'primary_surface', {
        color: pal.ice,
        roughness: 0.24,
        metalness: 0.08,
        clearcoat: 0.32,
        clearcoatRoughness: 0.18,
        aoMode: 'cool',
        weathering: roleProfile.weatheringPreset
    });
    const matIceDeep = makeMat('mat_glacier_ice_deep', 'primary_surface', {
        color: pal.iceDeep,
        roughness: 0.28,
        metalness: 0.08,
        clearcoat: 0.26,
        clearcoatRoughness: 0.22,
        aoMode: 'cool'
    });
    const matIron = makeMat('mat_frost_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_glacier_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_ice_crystal', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.76,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_glacier_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#2B3A4A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#8FD3F4';
        ctx.lineWidth = w * 0.035;
        for (let k = 0; k < 6; k++) {
            const ang = (k * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * rOut * 0.68, cy + Math.sin(ang) * rOut * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        roughness: 0.36,
        metalness: 0.22,
        clipCircle: true,
        polygonOffset: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_glacier;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glacier_snow) matByName.mat_glacier_snow.color.set(p.snow);
        if (matByName.mat_glacier_rock) matByName.mat_glacier_rock.color.set(p.rock);
        if (matByName.mat_glacier_ice) matByName.mat_glacier_ice.color.set(p.ice);
        if (matByName.mat_glacier_ice_deep) matByName.mat_glacier_ice_deep.color.set(p.iceDeep);
        if (matByName.mat_frost_iron) matByName.mat_frost_iron.color.set(p.iron);
        if (matByName.mat_glacier_brass) matByName.mat_glacier_brass.color.set(p.brass);
        if (matByName.mat_ice_crystal) matByName.mat_ice_crystal.color.set(p.glass);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.25);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.50);
        }
        if (matByName.mat_glacier_rune_decal) {
            setDayEmissive(matByName.mat_glacier_rune_decal, g, 0.15);
            setNightEmissive(matByName.mat_glacier_rune_decal, g, 0.85);
        }
    });

    const evalArchSoffitY = (zVal, clearH) => {
        const u = Math.max(-1, Math.min(1, zVal / L.archSpanHalfZ));
        return clearH * Math.cos(u * Math.PI * 0.5);
    };

    const buildArchProfile2D = (halfZ, spanHalfZ, clearH, topY, segs = 14) => {
        const pts = [[-halfZ, 0], [-spanHalfZ, 0]];
        for (let i = 1; i < segs; i++) {
            const t = i / segs;
            const u = -spanHalfZ + t * spanHalfZ * 2;
            const v = clearH * Math.sin(Math.PI * t);
            pts.push([u, v]);
        }
        pts.push([spanHalfZ, 0], [halfZ, 0], [halfZ, topY], [-halfZ, topY]);
        return pts;
    };

    // Primary: Vaulted glacier ice arch core + stepped outer glacier arch ribs
    const coreClearH = L.archH * 0.80;
    const coreArchPts = buildArchProfile2D(L.halfSnap - 0.02, L.archSpanHalfZ, coreClearH, L.deckBaseY + 0.04, 14);
    const archCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coreArchPts, L.deckW - 0.62, 0.025, {
        axis: 'x',
        cornerRadius: 0.03,
        bevelSegments: 2
    }));
    const archCore = markNamedPart(makeMesh('glacier_arch_vault', archCoreGeo, matIceDeep));
    animGroup.add(archCore);

    const ribClearH = L.archH * 0.75;
    const ribArchPts = buildArchProfile2D(L.halfSnap - 0.03, L.archSpanHalfZ - 0.06, ribClearH, L.deckBaseY + 0.025, 14);
    const archRibGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribArchPts, 0.28, 0.028, {
        axis: 'x',
        cornerRadius: 0.035,
        bevelSegments: 2
    }));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.36, 0.42, 0.018, 1, 2.4));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ribX = sgn * (L.deckW * 0.5 - 0.16);
        const rib = markNamedPart(makeMesh(`glacier_arch_rib_${tag}`, archRibGeo, matIce));
        rib.position.set(ribX, 0, 0);
        animGroup.add(rib);

        const keystone = markNamedPart(makeMesh(`glacier_keystone_${tag}`, keystoneGeo, matRock));
        keystone.position.set(sgn * (L.deckW * 0.5 + 0.015), L.deckBaseY - 0.08, 0);
        animGroup.add(keystone);

        mountSurfaceDecal(`keystone_rune_${tag}`, keystone, runeDecalMat, [0.28, 0.28], {
            face: sgn > 0 ? '+x' : '-x',
            shape: 'circle',
            surfaceOffset: 0.0045,
            parent: animGroup
        });
    }
    archRibGeo.dispose();
    keystoneGeo.dispose();

    // Primary: Stepped basalt permafrost abutment piers seated flat at y = 0
    const abutPierGeo = makeRoundedBox(L.deckW - 0.12, L.deckBaseY + 0.03, L.abutmentD, 0.022, {
        segments: 1,
        smoothness: 2.5,
        flatAxes: ['z']
    });
    const abutFootingGeo = makeRoundedBox(L.deckW + 0.14, 0.22, L.abutmentD + 0.06, 0.025, {
        segments: 1,
        smoothness: 2.4,
        flatAxes: ['z']
    });
    for (const zSgn of [-1, 1]) {
        const endTag = zSgn > 0 ? 'n' : 's';
        const pierZ = zSgn * (L.halfSnap - L.abutmentD * 0.5);
        const pier = markNamedPart(makeMesh(`basalt_abutment_${endTag}`, abutPierGeo, matRock));
        pier.position.set(0, (L.deckBaseY + 0.03) * 0.5, pierZ);
        animGroup.add(pier);

        const footZ = zSgn * (L.halfSnap - (L.abutmentD + 0.06) * 0.5);
        const footing = makeMesh(`basalt_footing_${endTag}`, abutFootingGeo, matRock);
        footing.position.set(0, 0.11, footZ);
        animGroup.add(footing);
    }
    abutPierGeo.dispose();
    abutFootingGeo.dispose();

    // Primary: 6.000m flush modular ice deck, snow treadway, and raised curbs
    const deckSlab = markNamedPart(makeMesh('bridge_ice_deck', makeRoundedBox(L.deckW, L.deckH, L.snap, 0.018, {
        segments: 1,
        smoothness: 2.5,
        flatAxes: ['z']
    }), matIce));
    deckSlab.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const snowTread = markNamedPart(makeMesh('bridge_snow_treadway', makeRoundedBox(L.roadW - 0.34, 0.024, L.snap, 0.008, {
        segments: 1,
        smoothness: 2.6,
        flatAxes: ['z']
    }), matSnow));
    snowTread.position.set(0, L.deckTopY + 0.008, 0);
    animGroup.add(snowTread);

    // Raised solid ice-stone stepping pavers (>= 0.016m, no polygonOffset)
    const paverCount = 7;
    const paverGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.32, 0.020, 0.52, 0.012, 1, 2.5));
    for (let i = 0; i < paverCount; i++) {
        const pz = -2.35 + (i / (paverCount - 1)) * 4.70;
        const paver = makeMesh(`bridge_ice_paver_${i + 1}`, paverGeo, matIce);
        paver.position.set((rand() - 0.5) * 0.08, L.deckTopY + 0.022, pz);
        paver.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(paver);
    }
    paverGeo.dispose();

    // Secondary: Curbs, snow-cap shoulders, storm grates, expansion joints & under-arch struts
    const curbGeo = makeRoundedBox(L.curbW, L.curbH + 0.04, L.snap, 0.020, {
        segments: 1,
        smoothness: 2.5,
        flatAxes: ['z']
    });
    const snowCapGeo = makeRoundedBox(L.curbW - 0.08, 0.042, L.snap, 0.016, {
        segments: 1,
        smoothness: 2.4,
        flatAxes: ['z']
    });
    const drainGeo = makeRecessedPanel(0.34, 0.05, 0.48, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const guideBezelGeo = makeRoundedBox(0.14, 0.030, 0.14, 0.008, 1, 2.5);
    const guideGemGeo = makeFaceted(makeLatheProfile([[0, 0], [0.042, 0.018], [0, 0.042]], 6));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.roadW * 0.5 + L.curbW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_ice_curb_${tag}`, curbGeo, matIceDeep));
        curb.position.set(curbX, L.deckTopY + (L.curbH - 0.04) * 0.5, 0);
        animGroup.add(curb);

        const cap = makeMesh(`bridge_curb_snow_${tag}`, snowCapGeo, matSnow);
        cap.position.set(curbX, L.curbTopY + 0.012, 0);
        animGroup.add(cap);

        const drain = markNamedPart(makeMesh(`bridge_melt_grate_${tag}`, drainGeo, matIron));
        drain.position.set(sgn * (L.roadW * 0.5 - 0.24), L.deckTopY - 0.012, sgn * 1.28);
        animGroup.add(drain);

        for (const gz of [-1.65, 0, 1.65]) {
            const bezel = makeMesh(`deck_guide_bezel_${tag}_${gz}`, guideBezelGeo, matBrass);
            bezel.position.set(sgn * (L.roadW * 0.5 - 0.10), L.deckTopY + 0.010, gz);
            animGroup.add(bezel);

            const gem = makeMesh(`deck_guide_gem_${tag}_${gz}`, guideGemGeo, matGlow, false);
            gem.position.set(sgn * (L.roadW * 0.5 - 0.10), L.deckTopY + 0.020, gz);
            animGroup.add(gem);
        }
    }
    curbGeo.dispose();
    snowCapGeo.dispose();
    drainGeo.dispose();
    guideBezelGeo.dispose();
    guideGemGeo.dispose();

    // Forged frost-iron expansion joints + chunky brass rivets at both ends
    const jointStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW - 0.08, 0.022, 0.14, 0.005, 1, 2.6));
    const rivetGeo = makeLatheProfile([[0, 0], [0.028, 0.005], [0.022, 0.020], [0, 0.024]], 6);
    for (const zSgn of [-1, 1]) {
        const endTag = zSgn > 0 ? 'n' : 's';
        const jz = zSgn * (L.halfSnap - 0.16);
        const strip = markNamedPart(makeMesh(`expansion_joint_${endTag}`, jointStripGeo, matIron));
        strip.position.set(0, L.deckTopY + 0.015, jz);
        animGroup.add(strip);

        for (const rx of [-1.35, -0.45, 0.45, 1.35]) {
            const rivet = makeMesh(`expansion_rivet_${endTag}_${rx}`, rivetGeo, matBrass);
            rivet.position.set(rx, L.deckTopY + 0.022, jz);
            animGroup.add(rivet);
        }
    }
    jointStripGeo.dispose();
    rivetGeo.dispose();

    // Underside structural frost-iron cross-tie struts inside the glacier vault
    for (const sz of [-1.25, 0, 1.25]) {
        const tieY = evalArchSoffitY(sz, ribClearH) + 0.06;
        const clampedY = Math.min(L.deckBaseY - 0.08, Math.max(0.28, tieY));
        makeStrutBetween(`arch_tie_strut_${sz}`, [-L.deckW * 0.5 + 0.16, clampedY, sz], [L.deckW * 0.5 - 0.16, clampedY, sz], 0.042, matIron, {
            embed: 0.05,
            radialSeg: 6,
            parent: animGroup
        });
    }

    // Secondary: Hanging sculpted icicle clusters driven by icicleCount knob
    const rIcicle = 0.062;
    const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0.0],
        [rIcicle * 0.35, 0.08],
        [rIcicle * 0.72, 0.24],
        [rIcicle, 0.42],
        [0, 0.46]
    ], 6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < L.icicleCount; i++) {
            const t = L.icicleCount > 1 ? i / (L.icicleCount - 1) : 0.5;
            const iz = -1.55 + t * 3.10;
            const soffitY = evalArchSoffitY(iz, ribClearH);
            const lenScale = 0.72 + (1 - Math.abs(t - 0.5) * 1.1) * 0.55 + (rand() - 0.5) * 0.18;
            const icicle = makeMesh(`arch_icicle_${tag}_${i + 1}`, icicleGeo, matGlass, false);
            icicle.scale.set(0.85 + rand() * 0.3, lenScale, 0.85 + rand() * 0.3);
            icicle.position.set(sgn * (L.deckW * 0.5 - 0.16), soffitY - 0.40 * lenScale + 0.035, iz);
            icicle.rotation.z = sgn * (rand() - 0.5) * 0.07;
            animGroup.add(icicle);

            const eaveIcicle = makeMesh(`eave_icicle_${tag}_${i + 1}`, icicleGeo, matIce);
            const eScale = 0.48 + rand() * 0.32;
            eaveIcicle.scale.set(0.65, eScale, 0.65);
            eaveIcicle.position.set(sgn * (L.deckW * 0.5 - 0.04), L.deckBaseY - 0.40 * eScale + 0.03, iz * 1.12);
            animGroup.add(eaveIcicle);
        }
    }
    icicleGeo.dispose();

    // Secondary: Optional Nordic-arctic lantern pylons + frost-iron guardrails
    if (L.hasLanternPylons) {
        const plinthGeo = makeRoundedBox(0.38, 0.20, 0.38, 0.018, 1, 2.5);
        const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.pylonH * 0.62, 0.28, 0.022, {
            segments: 1,
            smoothness: 2.4,
            taper: 0.82
        }));
        const collarGeo = makeRoundedBox(0.34, 0.08, 0.34, 0.014, 1, 2.5);
        const lanternGlassGeo = makeLatheProfile([
            [0, 0],
            [0.11, 0.01],
            [0.14, 0.14],
            [0.12, 0.28],
            [0, 0.30]
        ], 6);
        const rCrystal = 0.068;
        const coreGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [rCrystal, 0.11],
            [0, 0.22]
        ], 6));
        const roofCapGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [0.20, 0.02],
            [0.12, 0.14],
            [0.03, 0.24],
            [0, 0.28]
        ], 6));
        const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, L.railH + 0.05, 0.08, 0.010, 1, 2.5));
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.08, L.snap, 0.012, {
            segments: 1,
            smoothness: 2.5,
            flatAxes: ['z']
        }));
        const midRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05, 0.055, L.snap, 0.010, {
            segments: 1,
            smoothness: 2.5,
            flatAxes: ['z']
        }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.roadW * 0.5 + L.curbW * 0.5);

            for (const pz of [-2.12, 2.12]) {
                const pTag = pz > 0 ? 'n' : 's';
                const plinth = markNamedPart(makeMesh(`lantern_plinth_${tag}_${pTag}`, plinthGeo, matRock));
                plinth.position.set(px, L.curbTopY + 0.08, pz);
                animGroup.add(plinth);

                const colH = L.pylonH * 0.62;
                const col = makeMesh(`lantern_column_${tag}_${pTag}`, colGeo, matIce);
                col.position.set(px, L.curbTopY + 0.16 + colH * 0.5, pz);
                animGroup.add(col);

                const collarY = L.curbTopY + 0.16 + colH;
                const collar = makeMesh(`lantern_collar_${tag}_${pTag}`, collarGeo, matIron);
                collar.position.set(px, collarY + 0.03, pz);
                animGroup.add(collar);

                const core = makeMesh(`lantern_core_${tag}_${pTag}`, coreGeo, matGlow, false);
                core.position.set(px, collarY + 0.09, pz);
                animGroup.add(core);

                const lGlass = makeMesh(`lantern_glass_${tag}_${pTag}`, lanternGlassGeo, matGlass, false);
                lGlass.position.set(px, collarY + 0.06, pz);
                animGroup.add(lGlass);

                const cap = makeMesh(`lantern_cap_${tag}_${pTag}`, roofCapGeo, matBrass);
                cap.position.set(px, collarY + 0.34, pz);
                animGroup.add(cap);

                for (let c = 0; c < 4; c++) {
                    const ang = (c * Math.PI) / 2 + Math.PI / 4;
                    const sx = px + Math.cos(ang) * 0.125;
                    const sz = pz + Math.sin(ang) * 0.125;
                    makeStrutBetween(`lantern_bar_${tag}_${pTag}_${c}`, [sx, collarY + 0.05, sz], [sx, collarY + 0.36, sz], 0.014, matIron, {
                        embed: 0.02,
                        radialSeg: 6,
                        parent: animGroup
                    });
                }
            }

            for (const sz of [-1.06, 0, 1.06]) {
                const post = makeMesh(`parapet_stanchion_${tag}_${sz}`, stanchionGeo, matIron);
                post.position.set(px, L.curbTopY + L.railH * 0.5 - 0.01, sz);
                animGroup.add(post);
            }

            const topRail = markNamedPart(makeMesh(`parapet_top_rail_${tag}`, topRailGeo, matIron));
            topRail.position.set(px, L.curbTopY + L.railH - 0.04, 0);
            animGroup.add(topRail);

            const midRail = makeMesh(`parapet_mid_rail_${tag}`, midRailGeo, matBrass);
            midRail.position.set(px, L.curbTopY + L.railH * 0.50, 0);
            animGroup.add(midRail);
        }

        plinthGeo.dispose();
        colGeo.dispose();
        collarGeo.dispose();
        lanternGlassGeo.dispose();
        coreGeo.dispose();
        roofCapGeo.dispose();
        stanchionGeo.dispose();
        topRailGeo.dispose();
        midRailGeo.dispose();
    }

    // Tertiary Hero Asymmetry: Right-side crystal drift cluster + Left-side frozen frost boulder
    const driftBlobGeo = makeFaceted(makeSmoothBlob(0.24, {
        wSeg: 8,
        hSeg: 6,
        amp: 0.14,
        freq: 2.2,
        scaleX: 0.9,
        scaleY: 0.65,
        scaleZ: 1.5,
        seed: 19
    }));
    const snowDrift = markNamedPart(makeMesh('asymmetric_snow_drift', driftBlobGeo, matSnow));
    snowDrift.position.set(-(L.roadW * 0.5 + 0.02), L.curbTopY + 0.04, -0.58);
    snowDrift.rotation.y = 0.18;
    animGroup.add(snowDrift);

    const shardGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.095, 0.06],
        [0.072, 0.34],
        [0, 0.48]
    ], 5));
    for (let s = 0; s < 3; s++) {
        const shard = makeMesh(`glacier_crystal_shard_${s + 1}`, shardGeo, s === 0 ? matGlass : matIce, false);
        const sc = 0.72 + s * 0.18;
        shard.scale.set(sc, sc, sc);
        shard.position.set(L.roadW * 0.5 + L.curbW * 0.48, L.curbTopY - 0.02, 0.52 + (s - 1) * 0.16);
        shard.rotation.set((s - 1) * 0.20, s * 0.65, -0.18 - s * 0.08);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    // Standard modular bridge port sockets & analytical colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    addCollider({
        name: 'col_bridge_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBaseY + (L.deckH + L.curbH) * 0.5, 0],
        halfExtents: [L.deckW * 0.5, (L.deckH + L.curbH) * 0.5, L.halfSnap],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_abutment_s',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBaseY * 0.5, -(L.halfSnap - L.abutmentD * 0.5)],
        halfExtents: [L.deckW * 0.5, L.deckBaseY * 0.5, L.abutmentD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_abutment_n',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckBaseY * 0.5, L.halfSnap - L.abutmentD * 0.5],
        halfExtents: [L.deckW * 0.5, L.deckBaseY * 0.5, L.abutmentD * 0.5],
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