// Asset: modular_lava_cavern_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6m grid-locked vaulted volcanic basalt bridge over a molten magma cavern channel.
export const meta = {
    id: 'modular_lava_cavern_bridge',
    name: 'Modular Lava Cavern Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface', 'lava_chasm_span'],
    sceneTags: ['bridge', 'lava', 'volcanic', 'cavern', 'dungeon', 'modular', 'arch', 'span'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_magma', options: ['obsidian_magma', 'ashen_basalt', 'sulfuric_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.2, step: 0.2 },
        brazierPairs: { type: 'number', group: 'structure', default: 2, min: 0, max: 2, step: 1 },
        hasParapet: { type: 'boolean', group: 'structure', default: true },
        hasArchTruss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Magma Span',
            values: { colorway: 'obsidian_magma', accentColor: '', archHeight: 1.6, brazierPairs: 2, hasParapet: true, hasArchTruss: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Open Causeway',
            values: { colorway: 'ashen_basalt', accentColor: '', archHeight: 1.2, brazierPairs: 0, hasParapet: false, hasArchTruss: false, nightMode: false }
        },
        grand_max: {
            label: 'High Citadel Viaduct',
            values: { colorway: 'sulfuric_forge', accentColor: '', archHeight: 2.2, brazierPairs: 2, hasParapet: true, hasArchTruss: true, nightMode: false }
        },
        night_or_state: {
            label: 'Ember Glow Crossing',
            values: { colorway: 'obsidian_magma', accentColor: '#FF5A1F', archHeight: 1.8, brazierPairs: 2, hasParapet: true, hasArchTruss: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Trussed Bare Span',
            values: { colorway: 'ashen_basalt', accentColor: '#FF9E2C', archHeight: 1.4, brazierPairs: 1, hasParapet: false, hasArchTruss: true, nightMode: false }
        }
    },
    relatedAssets: [
        'volcanic_basalt_gate_arch',
        'obsidian_cavern_lava_pillar',
        'dwarven_forge_brazier_stand',
        'modular_magma_canal_straight'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_magma', 'ashen_basalt', 'sulfuric_forge'], 'obsidian_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 1.2, 2.2, 1.6);
    const brazierPairs = clampInt(options.brazierPairs, 0, 2, 2);
    const hasParapet = options.hasParapet !== undefined ? Boolean(options.hasParapet) : true;
    const hasArchTruss = options.hasArchTruss !== undefined ? Boolean(options.hasArchTruss) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, brazierPairs, hasParapet, hasArchTruss, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_magma: {
            basalt: '#3B3F47', trim: '#282B33', flagstone: '#4D525C',
            iron: '#363C45', bronze: '#C78E44', magma: '#FF5E1A', crust: '#23252C'
        },
        ashen_basalt: {
            basalt: '#5B5E63', trim: '#3D4046', flagstone: '#6F7278',
            iron: '#454C56', bronze: '#B8894B', magma: '#FF7B24', crust: '#32353B'
        },
        sulfuric_forge: {
            basalt: '#463F3B', trim: '#2E2826', flagstone: '#5E554F',
            iron: '#3B3736', bronze: '#D4A24C', magma: '#FF9E1B', crust: '#292422'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_magma;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const L = strictLayout({
        snap: 6.0,
        deckW: 4.16,
        parapetW: 0.52,
        totalW: 5.20,
        deckH: 0.24,
        archH: archHeight,
        deckBotY: archHeight,
        deckTopY: archHeight + 0.24,
        archClearH: archHeight - 0.26,
        springY: Math.max(0.28, (archHeight - 0.26) * 0.34),
        archHalfSpan: 2.14,
        curbH: 0.20,
        parapetWallH: 0.72,
        lavaBedH: 0.14,
        hasParapet,
        hasArchTruss,
        brazierPairs
    });

    const matBasalt = makeMat('mat_bridge_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.89, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bridge_obsidian_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'stone'
    });
    const matFlagstone = makeMat('mat_bridge_flagstone', 'primary_surface', {
        color: pal.flagstone, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBronze = makeMat('mat_bridge_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCrust = makeMat('mat_lava_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: magmaHex, roughness: 0.16, metalness: 0.04,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_magma;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_bridge_basalt) matByName.mat_bridge_basalt.color.set(p.basalt);
        if (matByName.mat_bridge_obsidian_trim) matByName.mat_bridge_obsidian_trim.color.set(p.trim);
        if (matByName.mat_bridge_flagstone) matByName.mat_bridge_flagstone.color.set(p.flagstone);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_bronze) matByName.mat_bridge_bronze.color.set(p.bronze);
        if (matByName.mat_lava_crust) matByName.mat_lava_crust.color.set(p.crust);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(mHex);
            setDayEmissive(matByName.mat_magma_core, mHex, 0.45);
            setNightEmissive(matByName.mat_magma_core, mHex, 1.55);
        }
    });

    // 1. Cavern Lava Channel & Cooled Obsidian Banks (strictly 6.0m flush along Z)
    const lavaBed = markNamedPart(makeMesh(
        'cavern_lava_bed',
        makeRoundedBox(L.totalW + 0.36, L.lavaBedH, L.snap, 0.015, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matCrust
    ));
    lavaBed.position.set(0, L.lavaBedH * 0.5, 0);
    animGroup.add(lavaBed);

    const magmaStream = markNamedPart(makeMesh(
        'cavern_magma_stream',
        makeRoundedBox(2.36, 0.036, L.snap, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }),
        matMagma, false
    ));
    magmaStream.position.set(0, L.lavaBedH + 0.014, 0);
    animGroup.add(magmaStream);

    const bankGeo = makeRoundedBox(1.38, 0.24, L.snap, 0.024, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bank = makeMesh(`cavern_obsidian_bank_${tag}`, bankGeo, matCrust);
        bank.position.set(sgn * (L.totalW * 0.5 - 0.56), 0.12, 0);
        animGroup.add(bank);
    }
    bankGeo.dispose();

    // 2. Twin Flush Modular Abutment Footings at z = ±3.0m
    const abutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.16, 0.36, 0.84, 0.022, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'fwd' : 'aft';
        const abut = markNamedPart(makeMesh(`bridge_abutment_${zTag}`, abutGeo, matTrim));
        abut.position.set(0, 0.18, zSgn * (L.snap * 0.5 - 0.42));
        animGroup.add(abut);
    }
    abutGeo.dispose();

    // 3. Sculpted Vaulted Masonry Arch Spandrels & Coffered Inner Barrel
    const buildArchProfile = (halfSpan, clearH, topY) => {
        const pts = [
            [-2.95, 0.08],
            [-2.95, topY],
            [2.95, topY],
            [2.95, 0.08],
            [halfSpan, 0.08],
            [halfSpan, L.springY]
        ];
        const segs = 12;
        for (let i = 1; i < segs; i++) {
            const ang = (i / segs) * Math.PI;
            pts.push([
                Math.cos(ang) * halfSpan,
                L.springY + Math.sin(ang) * (clearH - L.springY)
            ]);
        }
        pts.push([-halfSpan, L.springY], [-halfSpan, 0.08]);
        return pts;
    };

    const outerArchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildArchProfile(L.archHalfSpan, L.archClearH, L.deckBotY + 0.04),
        0.44, 0.022, { axis: 'x', bevelSegments: 2 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`bridge_arch_spandrel_${tag}`, outerArchGeo, matBasalt));
        rib.position.set(sgn * (L.deckW * 0.5 + 0.08), 0, 0);
        animGroup.add(rib);
    }
    outerArchGeo.dispose();

    const innerBarrelGeo = makeBeveledExtrude(
        buildArchProfile(L.archHalfSpan + 0.05, L.archClearH + 0.05, L.deckBotY + 0.02),
        L.deckW - 0.24, 0.015, { axis: 'x', bevelSegments: 1 }
    );
    const innerBarrel = markNamedPart(makeMesh('bridge_vault_soffit', innerBarrelGeo, matTrim));
    innerBarrel.position.set(0, 0, 0);
    animGroup.add(innerBarrel);

    // Sculpted Arch Keystone & Voussoir Trim Blocks
    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.26, 0.34, 0.018, { segments: 1, smoothness: smoothVal, taper: 1.18 }));
    const voussoirGeo = makeRoundedBox(0.50, 0.16, 0.22, 0.014, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ks = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keyGeo, matTrim));
        ks.position.set(sgn * (L.deckW * 0.5 + 0.08), L.archClearH + 0.06, 0);
        animGroup.add(ks);

        for (const frac of [0.22, 0.36, 0.64, 0.78]) {
            const ang = frac * Math.PI;
            const vz = Math.cos(ang) * (L.archHalfSpan + 0.03);
            const vy = L.springY + Math.sin(ang) * (L.archClearH - L.springY + 0.03);
            const vs = makeMesh(`bridge_voussoir_${tag}_${Math.round(frac * 100)}`, voussoirGeo, matTrim);
            vs.position.set(sgn * (L.deckW * 0.5 + 0.08), vy, vz);
            vs.rotation.x = Math.atan2(
                (L.archClearH - L.springY) * Math.cos(ang),
                -L.archHalfSpan * Math.sin(ang)
            );
            animGroup.add(vs);
        }
    }
    keyGeo.dispose();
    voussoirGeo.dispose();

    // 4. Cantilevered Roadway Deck Slab, Flagstones, Expansion Joints & Recessed Magma Grates
    const roadDeck = markNamedPart(makeMesh(
        'bridge_deck_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.deckH, L.snap, 0.020, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] })),
        matBasalt
    ));
    roadDeck.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    const corniceGeo = makeRoundedBox(0.18, 0.12, L.snap, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cornice = makeMesh(`bridge_deck_cornice_${tag}`, corniceGeo, matTrim);
        cornice.position.set(sgn * (L.totalW * 0.5 - 0.08), L.deckBotY - 0.04, 0);
        animGroup.add(cornice);
    }
    corniceGeo.dispose();

    // Raised volcanic flagstones (>= 0.018m proud, zero polygonOffset)
    const flagGeoA = bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.022, 0.86, 0.008, 1, smoothVal));
    const flagGeoB = bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.022, 0.86, 0.008, 1, smoothVal));
    for (const zCenter of [-2.26, -1.28, 1.28, 2.26]) {
        const isOuter = Math.abs(zCenter) > 1.8;
        const xOffsets = isOuter ? [-0.94, 0.94] : [-1.18, 0, 1.18];
        for (let i = 0; i < xOffsets.length; i++) {
            const flag = makeMesh(`bridge_flagstone_${zCenter > 0 ? 'f' : 'a'}_${Math.round(Math.abs(zCenter) * 10)}_${i}`, isOuter ? flagGeoA : flagGeoB, matFlagstone);
            flag.position.set(xOffsets[i], L.deckTopY + 0.011, zCenter);
            flag.rotation.y = (rand() - 0.5) * 0.025;
            animGroup.add(flag);
        }
    }
    flagGeoA.dispose();
    flagGeoB.dispose();

    // Forged-iron expansion joints near modular ends
    const jointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14, 0.026, 0.12, 0.006, 1, smoothVal));
    for (const zSgn of [-1, 1]) {
        const expJoint = markNamedPart(makeMesh(`bridge_expansion_joint_${zSgn > 0 ? 'fwd' : 'aft'}`, jointGeo, matIron));
        expJoint.position.set(0, L.deckTopY + 0.013, zSgn * 2.86);
        animGroup.add(expJoint);
    }
    jointGeo.dispose();

    // Central Bronze-Trimmed Volcanic Rune Medallion + 512px Canvas Decal
    const rMedallion = 0.56;
    const medGeo = makeLatheProfile([
        [0, 0], [rMedallion, 0], [rMedallion, 0.018],
        [rMedallion - 0.04, 0.028], [rMedallion - 0.06, 0.028],
        [rMedallion - 0.06, 0.022], [0, 0.022]
    ], 24);
    const medDisc = markNamedPart(makeMesh('bridge_center_medallion', medGeo, matBronze));
    medDisc.position.set(0, L.deckTopY, 0);
    animGroup.add(medDisc);

    const runeDecalMat = makeCanvasDecal('mat_bridge_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B2E36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.save();
        ctx.translate(cx, cy);
        for (let k = 0; k < 8; k++) {
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = k % 2 === 0 ? '#D4A24C' : magmaHex;
            ctx.beginPath();
            ctx.moveTo(0, -w * 0.30);
            ctx.lineTo(18, -w * 0.14);
            ctx.lineTo(-18, -w * 0.14);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, clipCircle: true, roughness: 0.52, metalness: 0.18,
        emissive: magmaHex, emissiveIntensity: nightMode ? 0.65 : 0.15,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.15,
        nightEmissive: magmaHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('bridge_rune_medallion_decal', medDisc, runeDecalMat, [0.88, 0.88], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Recessed gutter storm/magma vents along curb edges
    const grateGeo = makeRecessedPanel(0.32, 0.05, 0.54, 0.04, 0.036, 0.006, { upAxis: '+y' });
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.parapetW, L.curbH, L.snap, 0.018, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.deckW * 0.5 + L.parapetW * 0.5);
        const curb = markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(curbX, L.deckTopY + L.curbH * 0.5, 0);
        animGroup.add(curb);

        for (const gz of [-1.72, 1.72]) {
            const grate = makeMesh(`bridge_gutter_grate_${tag}_${gz > 0 ? 'f' : 'a'}`, grateGeo, matIron);
            grate.position.set(sgn * (L.deckW * 0.5 - 0.22), L.deckTopY - 0.010, gz);
            animGroup.add(grate);
        }
    }
    grateGeo.dispose();
    curbGeo.dispose();

    // 5. Structure Knob 1: Crenellated Guard Parapets vs Low Causeway Bollards
    const curbTopY = L.deckTopY + L.curbH;
    if (L.hasParapet) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, L.parapetWallH + 0.16, 0.42, 0.018, { segments: 1, smoothness: smoothVal, taper: 0.94 }));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.10, 0.48, 0.016, 1, smoothVal));
        const wallSegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, L.parapetWallH * 0.72, 1.62, 0.016, 1, smoothVal));
        const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.09, L.snap, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['z'] }));
        const collarGeo = makeRoundedBox(0.42, 0.07, 0.46, 0.008, 1, smoothVal);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.deckW * 0.5 + L.parapetW * 0.5);

            for (const pz of [-2.0, 0, 2.0]) {
                const post = markNamedPart(makeMesh(`parapet_post_${tag}_${Math.round(pz + 2)}`, postGeo, matBasalt));
                post.position.set(px, curbTopY + (L.parapetWallH + 0.16) * 0.5 - 0.02, pz);
                animGroup.add(post);

                const cap = makeMesh(`parapet_cap_${tag}_${Math.round(pz + 2)}`, capGeo, matTrim);
                cap.position.set(px, curbTopY + L.parapetWallH + 0.17, pz);
                animGroup.add(cap);

                const band = makeMesh(`parapet_iron_band_${tag}_${Math.round(pz + 2)}`, collarGeo, matIron);
                band.position.set(px, curbTopY + L.parapetWallH * 0.54, pz);
                animGroup.add(band);
            }

            for (const wz of [-1.0, 1.0]) {
                const wall = makeMesh(`parapet_wall_${tag}_${wz > 0 ? 'f' : 'a'}`, wallSegGeo, matBasalt);
                wall.position.set(px, curbTopY + L.parapetWallH * 0.36 - 0.02, wz);
                animGroup.add(wall);
            }

            const rail = markNamedPart(makeMesh(`parapet_iron_rail_${tag}`, topRailGeo, matIron));
            rail.position.set(px, curbTopY + L.parapetWallH + 0.02, 0);
            animGroup.add(rail);
        }
        postGeo.dispose();
        capGeo.dispose();
        wallSegGeo.dispose();
        topRailGeo.dispose();
        collarGeo.dispose();
    } else {
        const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.24, 0.018, { segments: 1, smoothness: smoothVal, taper: 0.86 }));
        const ringGeo = makeRoundedBox(0.26, 0.05, 0.26, 0.008, 1, smoothVal);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.deckW * 0.5 + L.parapetW * 0.5);
            for (const pz of [-2.0, 0, 2.0]) {
                const bol = makeMesh(`causeway_bollard_${tag}_${Math.round(pz + 2)}`, bollardGeo, matBasalt);
                bol.position.set(px, curbTopY + 0.15, pz);
                animGroup.add(bol);

                const ring = makeMesh(`causeway_bollard_band_${tag}_${Math.round(pz + 2)}`, ringGeo, matIron);
                ring.position.set(px, curbTopY + 0.22, pz);
                animGroup.add(ring);
            }
        }
        bollardGeo.dispose();
        ringGeo.dispose();
    }

    // 6. Structure Knob 2: Forged-Iron Brazier Sconces (0, 1, or 2 pairs)
    if (L.brazierPairs > 0) {
        const brazierZList = L.brazierPairs === 1 ? [0] : [-2.0, 2.0];
        const baseY = L.hasParapet ? curbTopY + L.parapetWallH + 0.21 : curbTopY + 0.31;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.11, 0], [0.13, 0.08], [0.24, 0.19],
            [0.26, 0.27], [0.22, 0.29], [0.17, 0.20], [0, 0.18]
        ], 14);
        const rimGeo = makeLatheProfile([
            [0, 0.25], [0.25, 0.25], [0.27, 0.28], [0.24, 0.30], [0, 0.30]
        ], 14);
        const emberGeo = makeSmoothBlob(0.14, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleY: 0.72, seed: 17 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * (L.deckW * 0.5 + L.parapetW * 0.5);
            for (const bz of brazierZList) {
                const idTag = `${tag}_${Math.round(bz + 2)}`;
                const bowl = markNamedPart(makeMesh(`brazier_bowl_${idTag}`, bowlGeo, matIron));
                bowl.position.set(bx, baseY - 0.02, bz);
                animGroup.add(bowl);

                const rim = makeMesh(`brazier_rim_${idTag}`, rimGeo, matBronze);
                rim.position.set(bx, baseY - 0.02, bz);
                animGroup.add(rim);

                const ember = makeMesh(`brazier_ember_${idTag}`, emberGeo, matMagma, false);
                ember.position.set(bx, baseY + 0.21, bz);
                animGroup.add(ember);
            }
        }
        bowlGeo.dispose();
        rimGeo.dispose();
        emberGeo.dispose();
    }

    // 7. Structure Knob 3: Under-Arch Forged-Iron Truss & Cutwater Pier Buttresses
    if (L.hasArchTruss) {
        const cutwaterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.36, 0], [0.36, 0], [0.28, 0.44], [0, 0.68], [-0.28, 0.44]
        ], 0.52, 0.02, { axis: 'y', bevelSegments: 1 }));
        const collarPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.24, 0.26, 0.012, 1, smoothVal));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const trussX = sgn * (L.deckW * 0.5 + 0.26);

            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'a';
                const pBot = [trussX, 0.36, zSgn * 2.48];
                const pMid = [trussX, L.deckBotY - 0.06, zSgn * 1.18];
                const pTop = [trussX, L.deckBotY - 0.06, zSgn * 2.48];
                makeStrutBetween(`arch_truss_diag_${tag}_${zTag}`, pBot, pMid, 0.055, matIron, { embed: 0.05, radialSeg: 8, parent: animGroup });
                makeStrutBetween(`arch_truss_vert_${tag}_${zTag}`, pBot, pTop, 0.052, matIron, { embed: 0.05, radialSeg: 8, parent: animGroup });

                const plate = makeMesh(`arch_truss_plate_${tag}_${zTag}`, collarPlateGeo, matBronze);
                plate.position.set(trussX, L.deckBotY - 0.06, zSgn * 1.18);
                animGroup.add(plate);

                const cw = markNamedPart(makeMesh(`pier_cutwater_${tag}_${zTag}`, cutwaterGeo, matTrim));
                cw.position.set(sgn * (L.totalW * 0.5 + 0.04), 0.28, zSgn * 2.52);
                cw.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                animGroup.add(cw);
            }
            makeStrutBetween(`arch_truss_tie_${tag}`, [trussX, L.deckBotY - 0.08, -1.24], [trussX, L.deckBotY - 0.08, 1.24], 0.048, matIron, { embed: 0.04, radialSeg: 8, parent: animGroup });
        }
        cutwaterGeo.dispose();
        collarPlateGeo.dispose();
    }

    // 8. Asymmetric Basalt Stalagmite Clusters Wedged into Lava Banks
    const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.32, 0.62, 0.30, 0.04, { segments: 1, smoothness: 2.0, taper: 0.45 })));
    const rockGeoB = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24, 0.44, 0.24, 0.03, { segments: 1, smoothness: 2.0, taper: 0.50 })));
    const rockPlacements = [
        { name: 'cavern_basalt_spire_l1', geo: rockGeoA, pos: [2.34, 0.30, -1.42], rot: [0.08, 0.42, -0.10] },
        { name: 'cavern_basalt_spire_l2', geo: rockGeoB, pos: [2.16, 0.24, -1.16], rot: [-0.06, 1.10, 0.08] },
        { name: 'cavern_basalt_spire_r1', geo: rockGeoA, pos: [-2.32, 0.30, 1.38], rot: [-0.09, -0.55, 0.11] }
    ];
    for (const r of rockPlacements) {
        const spire = makeMesh(r.name, r.geo, matCrust);
        spire.position.set(r.pos[0], r.pos[1], r.pos[2]);
        spire.rotation.set(r.rot[0], r.rot[1], r.rot[2]);
        animGroup.add(spire);
    }
    rockGeoA.dispose();
    rockGeoB.dispose();

    // 9. Modular Bridge Ports & Analytical Physics Colliders
    addSocket('entry_port', animGroup, [0, L.deckTopY, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckTopY, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(roadDeck, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lavaBed, { name: 'col_lava_chasm_bed', type: 'box', parentNode: animGroup, layer: 'terrain' });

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