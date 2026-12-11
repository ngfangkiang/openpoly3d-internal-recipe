// Asset: scent_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade luxury fragrance flacon with interchangeable cap/atomizer, backlit essence core, and optional marble plinth.
export const meta = {
    id: 'scent_bottle',
    name: 'Artisan Scent Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'table', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'fragrance_flacon'],
    sceneTags: ['ecommerce', 'product', 'perfume', 'scent', 'bottle', 'luxury', 'cosmetics', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_oud', options: ['amber_oud', 'rose_quartz', 'cobalt_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleWidth: { type: 'number', group: 'proportion', default: 0.52, min: 0.42, max: 0.64, step: 0.04 },
        capStyle: { type: 'select', group: 'structure', default: 'faceted_jewel', options: ['faceted_jewel', 'vintage_atomizer', 'minimal_cylinder'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amber Oud Crystal Flacon',
            values: { colorway: 'amber_oud', accentColor: '', bottleWidth: 0.52, capStyle: 'faceted_jewel', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Rose Minimalist',
            values: { colorway: 'rose_quartz', accentColor: '', bottleWidth: 0.42, capStyle: 'minimal_cylinder', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Vintage Atomizer',
            values: { colorway: 'amber_oud', accentColor: '', bottleWidth: 0.64, capStyle: 'vintage_atomizer', hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Cobalt Nocturne Glow',
            values: { colorway: 'cobalt_noir', accentColor: '#00E5FF', bottleWidth: 0.52, capStyle: 'faceted_jewel', hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Rose Boudoir Atomizer',
            values: { colorway: 'rose_quartz', accentColor: '#FF9E2C', bottleWidth: 0.56, capStyle: 'vintage_atomizer', hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['luxury_watch_display', 'ceramic_diffuser_set', 'cosmetic_serum_dropper', 'velvet_jewelry_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_oud', 'rose_quartz', 'cobalt_noir'], 'amber_oud');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleWidth = clamp(options.bottleWidth, 0.42, 0.64, 0.52);
    const capStyle = pick(options.capStyle, ['faceted_jewel', 'vintage_atomizer', 'minimal_cylinder'], 'faceted_jewel');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleWidth, capStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        amber_oud: {
            liquid: '#C97A2B', glass: '#FFF3DF', metal: '#D4A24C', lacquer: '#2A1D16',
            plinth: '#262426', velvet: '#5C222D', glow: '#FF9E2C', labelBg: '#F9F2E4', labelInk: '#2B1F17', title: 'AMBRE NOIR', sub: 'EXTRAIT DE PARFUM'
        },
        rose_quartz: {
            liquid: '#E07A96', glass: '#FFF0F5', metal: '#D9A79C', lacquer: '#3B252E',
            plinth: '#322C34', velvet: '#6B364B', glow: '#FF7AA8', labelBg: '#FFF7F9', labelInk: '#3A232D', title: 'ROSE VELOURS', sub: 'EAU DE PARFUM'
        },
        cobalt_noir: {
            liquid: '#2F6FD6', glass: '#E3F2FF', metal: '#B8C4D0', lacquer: '#1B2330',
            plinth: '#1E232B', velvet: '#24354F', glow: '#00E5FF', labelBg: '#F0F5FA', labelInk: '#1A2433', title: 'BLEU NUIT', sub: 'PARFUM INTENSE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_oud;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bottleW = bottleWidth * S;
    const bottleD = 0.30 * S;
    const bottleH = 0.58 * S;
    const plinthH = hasPedestal ? 0.16 * S : 0;
    const plinthW = Math.max(0.76 * S, bottleW + 0.24 * S);
    const plinthD = 0.58 * S;
    const padH = hasPedestal ? 0.026 * S : 0;
    const bottleBaseY = hasPedestal ? plinthH + padH - 0.008 * S : 0;
    const basePuntH = 0.10 * S;
    const bodyCenterY = bottleBaseY + basePuntH * 0.55 + bottleH * 0.5;
    const bodyTopY = bodyCenterY + bottleH * 0.5;
    const shoulderH = 0.058 * S;
    const neckBaseY = bodyTopY + shoulderH * 0.65;
    const neckH = 0.135 * S;
    const neckTopY = neckBaseY + neckH;

    const L = strictLayout({
        S, plinthW, plinthH, plinthD, padH, bottleBaseY, basePuntH,
        bottleW, bottleD, bottleH, bodyCenterY, bodyTopY, shoulderH,
        neckBaseY, neckH, neckTopY,
        rNeck: 0.082 * S, rNozzle: 0.044 * S, rMedallion: 0.064 * S,
        rJewel: 0.128 * S, rRing: 0.19 * S, rCap: 0.096 * S, rBulb: 0.092 * S
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 1.0, clearcoatRoughness: 0.06, renderOrder: 6, transparentLayer: 'outer'
    });
    const matLiquid = makeMat('mat_essence_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.14, metalness: 0.06,
        clearcoat: 0.85, clearcoatRoughness: 0.10,
        dayEmissive: pal.liquid, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matMetal = makeMat('mat_gold_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matLacquer = makeMat('mat_cap_lacquer', 'secondary_trim', {
        color: pal.lacquer, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.60
    });
    const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_velvet_cloth', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_essence_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_oud;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_essence_liquid) {
            matByName.mat_essence_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_essence_liquid, p.liquid, 0.16);
            setNightEmissive(matByName.mat_essence_liquid, g, 0.85);
        }
        if (matByName.mat_gold_metal) matByName.mat_gold_metal.color.set(p.metal);
        if (matByName.mat_cap_lacquer) matByName.mat_cap_lacquer.color.set(p.lacquer);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
        if (matByName.mat_velvet_cloth) matByName.mat_velvet_cloth.color.set(p.velvet);
        if (matByName.mat_essence_core) {
            matByName.mat_essence_core.color.set(g);
            setDayEmissive(matByName.mat_essence_core, g, 0.35);
            setNightEmissive(matByName.mat_essence_core, g, 1.45);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const velvetPad = markNamedPart(makeMesh(
            'showcase_velvet_tray',
            makeRoundedBox(L.plinthW * 0.86, L.padH, L.plinthD * 0.82, 0.011 * S, 2, 2.5),
            matVelvet
        ));
        velvetPad.position.set(0, L.plinthH + L.padH * 0.5 - 0.004 * S, 0);
        animGroup.add(velvetPad);

        const plinthRim = makeMesh(
            'showcase_plinth_rim',
            makeRoundedBox(L.plinthW * 0.94, 0.018 * S, L.plinthD * 0.92, 0.008 * S, 2, 2.5),
            matMetal
        );
        plinthRim.position.set(0, L.plinthH - 0.014 * S, 0);
        animGroup.add(plinthRim);

        const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.011 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151316';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FAF5EC';
            ctx2d.font = 'bold 42px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.title, w * 0.5, h * 0.40, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('100 ML  ·  3.4 FL.OZ', w * 0.5, h * 0.72, w - 56);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const basePunt = markNamedPart(makeMesh(
        'bottle_heavy_base',
        makeRoundedBox(L.bottleW * 0.94, L.basePuntH, L.bottleD * 0.94, 0.026 * S, 3, 2.55),
        matGlass
    ));
    basePunt.position.set(0, L.bottleBaseY + L.basePuntH * 0.5, 0);
    animGroup.add(basePunt);

    const baseTrim = makeMesh(
        'bottle_bottom_brass_ring',
        makeRoundedBox(L.bottleW * 0.98, 0.024 * S, L.bottleD * 0.98, 0.010 * S, 2, 2.5),
        matMetal
    );
    baseTrim.position.set(0, L.bottleBaseY + 0.016 * S, 0);
    animGroup.add(baseTrim);

    const bottleGlass = markNamedPart(makeMesh(
        'bottle_body_glass',
        makeRoundedBox(L.bottleW, L.bottleH, L.bottleD, 0.072 * S, 3, 2.6, 1.04),
        matGlass
    ));
    bottleGlass.position.set(0, L.bodyCenterY, 0);
    animGroup.add(bottleGlass);

    const bottleShoulder = makeMesh(
        'bottle_shoulder_step',
        makeRoundedBox(L.bottleW * 0.68, L.shoulderH, L.bottleD * 0.70, 0.026 * S, 3, 2.55),
        matGlass
    );
    bottleShoulder.position.set(0, L.bodyTopY + L.shoulderH * 0.25, 0);
    animGroup.add(bottleShoulder);

    const liquidH = L.bottleH * 0.66;
    const liquidBotY = L.bodyCenterY - L.bottleH * 0.40;
    const liquidBody = markNamedPart(makeMesh(
        'bottle_liquid_body',
        makeRoundedBox(L.bottleW * 0.78, liquidH, L.bottleD * 0.72, 0.050 * S, 3, 2.5),
        matLiquid
    ));
    liquidBody.position.set(0, liquidBotY + liquidH * 0.5, 0);
    animGroup.add(liquidBody);

    const meniscusGeo = makeLatheProfile([
        [0, 0], [L.bottleW * 0.34, 0], [L.bottleW * 0.37, 0.012 * S],
        [L.bottleW * 0.35, 0.022 * S], [L.bottleW * 0.20, 0.016 * S], [0, 0.014 * S]
    ], 18, [1.0, 1.0, (L.bottleD * 0.68) / (L.bottleW * 0.74)]);
    const meniscus = makeMesh('bottle_liquid_meniscus', meniscusGeo, matLiquid);
    meniscus.position.set(0, liquidBotY + liquidH - 0.008 * S, 0);
    animGroup.add(meniscus);

    const dipTubeGeo = makeTaperedTube([
        [0, L.neckBaseY + 0.02 * S, 0],
        [0.015 * S, L.bodyCenterY + 0.08 * S, 0.006 * S],
        [0.055 * S, L.bodyCenterY - 0.12 * S, 0.018 * S],
        [L.bottleW * 0.28, liquidBotY + 0.028 * S, 0.025 * S]
    ], [0.009 * S, 0.008 * S, 0.008 * S, 0.007 * S], 14, 8);
    animGroup.add(makeMesh('bottle_dip_tube', dipTubeGeo, matMetal));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyCenterY + 0.02 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    coreGeo.scale(0.85, 1.25, 0.85);
    corePivot.add(makeMesh('essence_core_drop', coreGeo, matCore, false));

    const sideFluteGeo = makeRoundedBox(0.036 * S, L.bottleH * 0.74, 0.068 * S, 0.012 * S, 2, roleProfile.smoothness);
    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const flute = makeMesh(`bottle_side_flute_${sx > 0 ? 'l' : 'r'}`, sideFluteGeo, matMetal);
        flute.position.set(sx * (L.bottleW * 0.5 + 0.006 * S), L.bodyCenterY, 0);
        animGroup.add(flute);
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`bottle_corner_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.bottleW * 0.45), L.bodyCenterY + sy * (L.bottleH * 0.42), L.bottleD * 0.47);
            animGroup.add(stud);
        }
    }
    sideFluteGeo.dispose();

    const frontFrameW = L.bottleW * 0.62;
    const frontFrameH = L.bottleH * 0.48;
    const frontFrame = markNamedPart(makeMesh(
        'bottle_front_frame',
        makeRecessedPanel(frontFrameW, frontFrameH, 0.032 * S, 0.024 * S, 0.016 * S, 0.006 * S),
        matMetal
    ));
    frontFrame.position.set(0, L.bodyCenterY - 0.01 * S, L.bottleD * 0.5 + 0.008 * S);
    animGroup.add(frontFrame);

    const matFrontLabel = makeCanvasDecal('mat_bottle_front_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.labelBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.labelInk;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(32, 32, w - 64, h - 64);
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 62);
        ctx2d.lineTo(w * 0.5 + 24, 96);
        ctx2d.lineTo(w * 0.5, 130);
        ctx2d.lineTo(w * 0.5 - 24, 96);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.title, w * 0.5, h * 0.48, w - 96);
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.25, h * 0.59, w * 0.5, 4);
        ctx2d.fillStyle = pal.labelInk;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText(pal.sub, w * 0.5, h * 0.70, w - 96);
        ctx2d.font = '500 18px sans-serif';
        ctx2d.fillText('MAISON OPENPOLY · PARIS', w * 0.5, h * 0.83, w - 96);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.04 });

    mountSurfaceDecal('bottle_front_label', frontFrame, matFrontLabel, [frontFrameW * 0.84, frontFrameH * 0.84], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 6, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const rivet = makeMesh(`bottle_front_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matLacquer);
            rivet.position.set(
                sx * (frontFrameW * 0.44),
                L.bodyCenterY - 0.01 * S + sy * (frontFrameH * 0.43),
                L.bottleD * 0.5 + 0.025 * S
            );
            animGroup.add(rivet);
        }
    }
    rivetGeo.dispose();
    studGeo.dispose();

    const rearRecess = makeMesh(
        'bottle_rear_recess',
        makeRecessedPanel(L.bottleW * 0.54, L.bottleH * 0.42, 0.030 * S, 0.022 * S, 0.015 * S, 0.005 * S),
        matLacquer
    );
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bodyCenterY, -L.bottleD * 0.5 - 0.006 * S);
    animGroup.add(rearRecess);

    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.008 * S],
        [L.rMedallion * 0.96, 0.018 * S], [0, 0.018 * S]
    ], 18);
    medGeo.rotateX(-Math.PI * 0.5);
    const rearMedallion = makeMesh('bottle_rear_medallion', medGeo, matMetal);
    rearMedallion.position.set(0, L.bodyCenterY, -L.bottleD * 0.5 - 0.012 * S);
    animGroup.add(rearMedallion);

    const matRearSeal = makeCanvasDecal('mat_bottle_rear_seal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.lacquer;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 44px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('N° 09', w * 0.5, h * 0.45, w * 0.68);
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('BATCH 2026', w * 0.5, h * 0.68, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.14 });
    mountSurfaceDecal('bottle_rear_seal', rearMedallion, matRearSeal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const neckCollarGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.24, 0], [L.rNeck * 1.20, 0.022 * S],
        [L.rNeck * 0.96, 0.036 * S], [L.rNeck * 0.94, L.neckH * 0.72],
        [L.rNeck * 1.08, L.neckH * 0.84], [L.rNeck * 1.04, L.neckH], [0, L.neckH]
    ], 20);
    const neckCollar = markNamedPart(makeMesh('bottle_neck_collar', neckCollarGeo, matMetal));
    neckCollar.position.set(0, L.neckBaseY, 0);
    animGroup.add(neckCollar);

    const neckRingGeo = makeLatheProfile([
        [0, 0], [L.rNeck * 1.16, 0], [L.rNeck * 1.22, 0.012 * S],
        [L.rNeck * 1.16, 0.024 * S], [0, 0.024 * S]
    ], 20);
    const neckRingBot = makeMesh('bottle_neck_ring_lower', neckRingGeo, matLacquer);
    neckRingBot.position.set(0, L.neckBaseY + 0.024 * S, 0);
    const neckRingTop = makeMesh('bottle_neck_ring_upper', neckRingGeo, matLacquer);
    neckRingTop.position.set(0, L.neckBaseY + L.neckH * 0.62, 0);
    animGroup.add(neckRingBot, neckRingTop);
    neckRingGeo.dispose();

    const neckEmblem = makeMesh('bottle_neck_emblem', makeRoundedBox(0.056 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal);
    neckEmblem.position.set(0, L.neckBaseY + L.neckH * 0.45, L.rNeck * 1.05);
    animGroup.add(neckEmblem);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle, 0], [L.rNozzle, 0.056 * S], [L.rNozzle * 0.86, 0.064 * S], [0, 0.064 * S]
    ], 16);
    const sprayerNozzle = markNamedPart(makeMesh('bottle_sprayer_nozzle', nozzleGeo, matMetal));
    sprayerNozzle.position.set(0, L.neckTopY - 0.008 * S, 0);
    animGroup.add(sprayerNozzle);

    const nozzleTip = makeMesh('bottle_nozzle_tip', new THREE.SphereGeometry(0.011 * S, 8, 6), matLacquer);
    nozzleTip.position.set(0, L.neckTopY + 0.032 * S, L.rNozzle + 0.002 * S);
    animGroup.add(nozzleTip);

    let topAnchorY = L.neckTopY + 0.24 * S;

    if (capStyle === 'faceted_jewel') {
        const crownBaseGeo = makeLatheProfile([
            [0, 0], [L.rCap * 1.05, 0], [L.rCap * 1.12, 0.026 * S],
            [L.rCap * 0.96, 0.052 * S], [0, 0.052 * S]
        ], 18);
        const crownBase = markNamedPart(makeMesh('cap_jewel_base', crownBaseGeo, matMetal));
        crownBase.position.set(0, L.neckTopY + 0.034 * S, 0);
        animGroup.add(crownBase);

        const jewelY = L.neckTopY + 0.165 * S;
        const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rJewel, 0)));
        jewelGeo.scale(1.0, 1.12, 0.88);
        const jewelMesh = markNamedPart(makeMesh('cap_jewel_crown', jewelGeo, matGlass));
        jewelMesh.position.set(0, jewelY, 0);
        animGroup.add(jewelMesh);

        const jewelCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rJewel * 0.48, 0)));
        const jewelCore = makeMesh('cap_jewel_inner_gem', jewelCoreGeo, matCore, false);
        jewelCore.position.set(0, jewelY, 0);
        animGroup.add(jewelCore);

        const prongGeo = makeRoundedBox(0.022 * S, 0.085 * S, 0.022 * S, 0.006 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const prong = makeMesh(`cap_jewel_prong_${i}`, prongGeo, matMetal);
            prong.position.set(Math.cos(ang) * (L.rCap * 0.78), L.neckTopY + 0.095 * S, Math.sin(ang) * (L.rCap * 0.78));
            prong.rotation.y = -ang;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, jewelY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
        }));
        const haloGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 24);
        const haloMesh = makeMesh('cap_aura_halo_ring', haloGeo, matMetal);
        haloMesh.rotation.set(0.55, 0, 0.22);
        ringPivot.add(haloMesh);
        haloGeo.dispose();
        topAnchorY = jewelY + L.rJewel * 1.25;
    } else if (capStyle === 'vintage_atomizer') {
        const finialGeo = makeLatheProfile([
            [0, 0], [L.rNozzle * 1.18, 0], [L.rNozzle * 1.22, 0.024 * S],
            [L.rNozzle * 0.90, 0.052 * S], [L.rNozzle * 0.35, 0.068 * S], [0, 0.072 * S]
        ], 18);
        const topFinial = markNamedPart(makeMesh('atomizer_top_finial', finialGeo, matMetal));
        topFinial.position.set(0, L.neckTopY + 0.048 * S, 0);
        animGroup.add(topFinial);

        const elbowGeo = makeTaperedTube([
            [L.rNozzle * 0.65, L.neckTopY + 0.032 * S, 0],
            [L.rNozzle + 0.075 * S, L.neckTopY + 0.036 * S, 0],
            [L.rNozzle + 0.135 * S, L.neckTopY + 0.004 * S, 0]
        ], [0.018 * S, 0.016 * S, 0.015 * S], 10, 10);
        animGroup.add(makeMesh('atomizer_elbow', elbowGeo, matMetal));

        const bulbX = L.bottleW * 0.5 + 0.13 * S;
        const bulbTopY = L.bodyCenterY + L.bottleH * 0.22;
        const hoseGeo = makeTaperedTube([
            [L.rNozzle + 0.125 * S, L.neckTopY + 0.010 * S, 0],
            [bulbX - 0.04 * S, L.neckTopY - 0.06 * S, 0.015 * S],
            [bulbX, bulbTopY + 0.06 * S, 0.010 * S],
            [bulbX, bulbTopY, 0]
        ], [0.013 * S, 0.013 * S, 0.014 * S, 0.018 * S], 14, 10);
        animGroup.add(makeMesh('atomizer_hose', hoseGeo, matVelvet));

        const bulbGeo = makeLatheProfile([
            [0, -0.17 * S], [L.rBulb * 0.45, -0.155 * S], [L.rBulb * 0.92, -0.11 * S],
            [L.rBulb, -0.055 * S], [L.rBulb * 0.72, 0.005 * S], [0.026 * S, 0.032 * S], [0, 0.036 * S]
        ], 18);
        const bulbMesh = markNamedPart(makeMesh('atomizer_bulb', bulbGeo, matVelvet));
        bulbMesh.position.set(bulbX, bulbTopY - 0.02 * S, 0);
        animGroup.add(bulbMesh);

        const bulbCollarGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.035 * S, 0.016 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
        ], 14);
        const bulbCollar = makeMesh('atomizer_tassel_collar', bulbCollarGeo, matMetal);
        bulbCollar.position.set(bulbX, bulbTopY - 0.21 * S, 0);
        animGroup.add(bulbCollar);

        const tasselGeo = makeLatheProfile([
            [0, -0.11 * S], [0.044 * S, -0.105 * S], [0.036 * S, -0.045 * S],
            [0.022 * S, 0], [0, 0]
        ], 16);
        const tassel = makeMesh('atomizer_tassel_skirt', tasselGeo, matVelvet);
        tassel.position.set(bulbX, bulbTopY - 0.205 * S, 0);
        animGroup.add(tassel);
        topAnchorY = L.neckTopY + 0.13 * S;
    } else {
        const capH = 0.185 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [L.rCap, 0], [L.rCap * 1.03, 0.016 * S],
            [L.rCap * 1.03, capH - 0.024 * S], [L.rCap * 0.92, capH], [0, capH]
        ], 22);
        const capBody = markNamedPart(makeMesh('cap_minimal_body', capGeo, matLacquer));
        capBody.position.set(0, L.neckTopY + 0.004 * S, 0);
        animGroup.add(capBody);

        const bandGeo = makeLatheProfile([
            [0, 0], [L.rCap * 1.06, 0], [L.rCap * 1.08, 0.014 * S],
            [L.rCap * 1.06, 0.028 * S], [0, 0.028 * S]
        ], 22);
        const capBand = makeMesh('cap_minimal_band', bandGeo, matMetal);
        capBand.position.set(0, L.neckTopY + 0.032 * S, 0);
        animGroup.add(capBand);

        const coinGeo = makeLatheProfile([
            [0, 0], [L.rCap * 0.68, 0], [L.rCap * 0.66, 0.014 * S], [0, 0.014 * S]
        ], 20);
        const topInlay = makeMesh('cap_minimal_inlay', coinGeo, matMetal);
        topInlay.position.set(0, L.neckTopY + capH - 0.004 * S, 0);
        animGroup.add(topInlay);

        const topRingGeo = new THREE.TorusGeometry(L.rCap * 0.50, 0.008 * S, 8, 22);
        const topRing = makeMesh('cap_minimal_ring', topRingGeo, matLacquer);
        topRing.rotation.x = Math.PI * 0.5;
        topRing.position.set(0, L.neckTopY + capH + 0.010 * S, 0);
        animGroup.add(topRing);
        topRingGeo.dispose();
        topAnchorY = L.neckTopY + capH + 0.02 * S;
    }

    addSocket('label_anchor', animGroup, [0, topAnchorY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_scent_bottle_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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