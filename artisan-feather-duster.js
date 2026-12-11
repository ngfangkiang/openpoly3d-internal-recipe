// Asset: artisan_feather_duster | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi commercial artisan feather dust duster with turned wood handle, spiral leather wrap, brass ferrule, layered sculpted plumage, skinned lanyard, and optional display plinth.

export const meta = {
    id: 'artisan_feather_duster',
    name: 'Artisan Feather Dust Duster',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool'],
    sceneTags: ['duster', 'cleaning', 'artisan', 'feather', 'ecommerce', 'household', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_ostrich', options: ['walnut_ostrich', 'pastel_microfiber', 'atelier_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        plumeTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut & Ostrich Hero',
            values: { colorway: 'walnut_ostrich', accentColor: '', handleLength: 0.62, plumeTiers: 3, hasStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Pastel Handheld',
            values: { colorway: 'pastel_microfiber', accentColor: '', handleLength: 0.48, plumeTiers: 2, hasStand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Atelier Noir Edition',
            values: { colorway: 'atelier_noir', accentColor: '#D4A24C', handleLength: 0.78, plumeTiers: 4, hasStand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Studio Display',
            values: { colorway: 'atelier_noir', accentColor: '#FF9E2C', handleLength: 0.68, plumeTiers: 3, hasStand: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Fluffy Pastel Tabletop',
            values: { colorway: 'pastel_microfiber', accentColor: '#00E5FF', handleLength: 0.54, plumeTiers: 4, hasStand: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['countertop_dustpan_brush', 'bamboo_broom_stand', 'glass_spray_bottle', 'woven_laundry_hamper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFeatherGeo,
        wrapRibbonOnSurface, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_ostrich', 'pastel_microfiber', 'atelier_noir'], 'walnut_ostrich');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.48, 0.78, 0.62);
    const plumeTiers = clampInt(options.plumeTiers, 2, 4, 3);
    const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, handleLength, plumeTiers, hasStand, nightMode, scale: S });

    const PALETTES = {
        walnut_ostrich: {
            wood: '#8C5A34',
            leather: '#5A3A22',
            metal: '#D4A24C',
            plumeMain: '#F2E7D5',
            plumeTip: '#C8A67D',
            plinth: '#322B27',
            glow: '#FF9E2C'
        },
        pastel_microfiber: {
            wood: '#CFA578',
            leather: '#9A6F52',
            metal: '#C2CDD8',
            plumeMain: '#9AD8E8',
            plumeTip: '#FFF6E5',
            plinth: '#3A434E',
            glow: '#00E5FF'
        },
        atelier_noir: {
            wood: '#3A3532',
            leather: '#282422',
            metal: '#D4A24C',
            plumeMain: '#474D57',
            plumeTip: '#C4B39A',
            plinth: '#23272E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_ostrich;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const handleH = handleLength * S;
    const plinthH = hasStand ? 0.095 * S : 0;
    const cradleH = hasStand ? 0.075 * S : 0;
    const handleBaseY = hasStand ? plinthH + 0.018 * S : 0;

    const L = strictLayout({
        S,
        hasStand,
        plumeTiers,
        plinthW: 0.44 * S,
        plinthH,
        plinthD: 0.34 * S,
        cradleH,
        handleBaseY,
        handleH,
        rPommel: 0.044 * S,
        rGrip: 0.032 * S,
        rWaist: 0.024 * S,
        rBolster: 0.036 * S,
        rFerruleBot: 0.038 * S,
        rFerruleTop: 0.048 * S,
        ferruleH: 0.115 * S,
        plumeCoreH: 0.16 * S,
        rPlumeCore: 0.056 * S,
        featherLenBase: 0.30 * S
    });

    const matWood = makeMat('mat_duster_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_duster_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matBrass = makeMat('mat_duster_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matPlumeMain = makeMat('mat_duster_plume_main', 'cloth_accent', {
        color: pal.plumeMain, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlumeTip = makeMat('mat_duster_plume_tip', 'cloth_accent', {
        color: pal.plumeTip, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_duster_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_duster_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_ostrich;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_duster_wood) matByName.mat_duster_wood.color.set(p.wood);
        if (matByName.mat_duster_leather) matByName.mat_duster_leather.color.set(p.leather);
        if (matByName.mat_duster_metal) matByName.mat_duster_metal.color.set(p.metal);
        if (matByName.mat_duster_plume_main) matByName.mat_duster_plume_main.color.set(p.plumeMain);
        if (matByName.mat_duster_plume_tip) matByName.mat_duster_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_duster_plinth) matByName.mat_duster_plinth.color.set(p.plinth);
        if (matByName.mat_duster_glow) {
            matByName.mat_duster_glow.color.set(g);
            setDayEmissive(matByName.mat_duster_glow, g, 0.22);
            setNightEmissive(matByName.mat_duster_glow, g, 1.45);
        }
    });

    const standNodes = [];
    if (L.hasStand) {
        const plinth = markNamedPart(makeMesh(
            'duster_display_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);
        standNodes.push(plinth);

        const footGeo = makeRoundedBox(0.068 * S, 0.020 * S, 0.068 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`duster_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.37), 0.010 * S, sz * (L.plinthD * 0.35));
                animGroup.add(foot);
                standNodes.push(foot);
            }
        }
        footGeo.dispose();

        const cradleGeo = makeLatheProfile([
            [0, 0],
            [0.088 * S, 0],
            [0.084 * S, 0.016 * S],
            [0.066 * S, 0.030 * S],
            [0.062 * S, L.cradleH],
            [0.052 * S, L.cradleH],
            [0.048 * S, 0.022 * S],
            [0, 0.022 * S]
        ], 20);
        const cradle = markNamedPart(makeMesh('duster_stand_cradle', cradleGeo, matBrass));
        cradle.position.set(0, L.plinthH - 0.008 * S, 0);
        animGroup.add(cradle);
        standNodes.push(cradle);

        const plaqueHousing = markNamedPart(makeMesh(
            'duster_plaque_bezel',
            makeRoundedBox(0.24 * S, 0.062 * S, 0.030 * S, 0.008 * S, 2, roleProfile.smoothness),
            matBrass
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.009 * S, [0, 0, 0], animGroup);
        standNodes.push(plaqueHousing);

        const matPlaque = makeCanvasDecal('mat_duster_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ATELIER DUSTER', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('NO. 04 · SOFT PLUME', w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('duster_plaque_face', plaqueHousing, matPlaque, [0.205 * S, 0.044 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearRecess = makeMesh(
            'duster_plinth_rear_vent',
            makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.54, 0.026 * S, 0.016 * S, 0.014 * S, 0.005 * S),
            matBrass
        );
        rearRecess.rotation.y = Math.PI;
        rearRecess.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearRecess);
    }

    const handleProfile = [
        [0, 0],
        [L.rPommel * 0.86, 0],
        [L.rPommel, 0.024 * S],
        [L.rPommel * 0.96, 0.058 * S],
        [L.rGrip * 1.06, L.handleH * 0.16],
        [L.rGrip, L.handleH * 0.34],
        [L.rGrip * 0.92, L.handleH * 0.52],
        [L.rWaist, L.handleH * 0.72],
        [L.rBolster * 0.88, L.handleH * 0.86],
        [L.rBolster, L.handleH * 0.94],
        [L.rBolster * 0.90, L.handleH],
        [0, L.handleH]
    ];
    const handleMesh = markNamedPart(makeMesh('duster_wood_handle', makeLatheProfile(handleProfile, 22), matWood));
    handleMesh.position.set(0, L.handleBaseY, 0);
    animGroup.add(handleMesh);

    const pommelCapGeo = makeLatheProfile([
        [0, 0],
        [L.rPommel * 0.88, 0],
        [L.rPommel * 1.04, 0.016 * S],
        [L.rPommel * 1.02, 0.032 * S],
        [L.rPommel * 0.82, 0.038 * S],
        [0, 0.038 * S]
    ], 18);
    const pommelCap = markNamedPart(makeMesh('duster_pommel_cap', pommelCapGeo, matBrass));
    pommelCap.position.set(0, L.handleBaseY - 0.002 * S, 0);
    animGroup.add(pommelCap);

    const gripWrapY0 = L.handleBaseY + L.handleH * 0.14;
    const gripWrapY1 = L.handleBaseY + L.handleH * 0.56;
    const gripWrapGeo = wrapRibbonOnSurface(
        (_y, t) => L.rGrip * (1.05 - 0.12 * t),
        gripWrapY0,
        gripWrapY1,
        { turns: 5.5, samples: 84, thickness: 0.0045 * S, width: 0.022 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    const gripWrap = markNamedPart(makeMesh('duster_leather_grip_wrap', gripWrapGeo, matLeather));
    animGroup.add(gripWrap);

    const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 16);
    const eyelet = markNamedPart(makeMesh('duster_pommel_eyelet', eyeletGeo, matBrass));
    eyelet.position.set(L.rPommel * 0.88, L.handleBaseY + 0.036 * S, -0.012 * S);
    eyelet.rotation.set(0.15, -0.45, 0);
    animGroup.add(eyelet);

    const lanyardY = L.handleBaseY + 0.036 * S;
    const lanyardPts = [
        [L.rPommel * 0.88, lanyardY, -0.014 * S],
        [L.rPommel * 1.55, lanyardY + 0.018 * S, -0.048 * S],
        [L.rPommel * 2.05, lanyardY + 0.056 * S, -0.082 * S],
        [L.rPommel * 1.65, lanyardY + 0.092 * S, -0.056 * S]
    ];
    makeSkinnedTube('duster_leather_lanyard', lanyardPts, [0.0055 * S, 0.0052 * S, 0.0048 * S, 0.0044 * S], matLeather, {
        boneCount: 3, bonePrefix: 'lanyard', parent: animGroup, profile: 'strap', aspect: 0.55, tubularSeg: 16, radialSeg: 8
    });

    const ferruleY = L.handleBaseY + L.handleH - 0.016 * S;
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rFerruleBot * 0.92, 0],
        [L.rFerruleBot * 1.04, 0.018 * S],
        [L.rFerruleBot * 0.98, 0.042 * S],
        [L.rFerruleTop * 0.96, 0.078 * S],
        [L.rFerruleTop * 1.06, 0.098 * S],
        [L.rFerruleTop, L.ferruleH],
        [0, L.ferruleH]
    ], 22);
    const ferrule = markNamedPart(makeMesh('duster_brass_ferrule', bakeConvexEdgeHighlight(ferruleGeo, 0.10), matBrass));
    ferrule.position.set(0, ferruleY, 0);
    animGroup.add(ferrule);

    const cinchGeo = new THREE.TorusGeometry(L.rFerruleTop * 1.03, 0.0068 * S, 8, 22);
    const cinchBot = makeMesh('duster_ferrule_cinch_bot', cinchGeo, matBrass);
    cinchBot.rotation.x = Math.PI * 0.5;
    cinchBot.position.set(0, ferruleY + 0.022 * S, 0);
    const cinchTop = makeMesh('duster_ferrule_cinch_top', cinchGeo, matBrass);
    cinchTop.rotation.x = Math.PI * 0.5;
    cinchTop.position.set(0, ferruleY + L.ferruleH - 0.018 * S, 0);
    animGroup.add(cinchBot, cinchTop);
    cinchGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    const rivetCount = 6;
    for (let i = 0; i < rivetCount; i++) {
        const ang = (i / rivetCount) * Math.PI * 2 + Math.PI / 6;
        const rMid = (L.rFerruleBot + L.rFerruleTop) * 0.49;
        const rivet = makeMesh(`duster_ferrule_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.sin(ang) * rMid, ferruleY + L.ferruleH * 0.52, Math.cos(ang) * rMid);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const medallionRadius = 0.019 * S;
    const medallionGeo = makeLatheProfile([
        [0, 0],
        [medallionRadius, 0],
        [medallionRadius, 0.007 * S],
        [medallionRadius * 0.86, 0.010 * S],
        [0, 0.010 * S]
    ], 16);
    const medallion = markNamedPart(makeMesh('duster_brand_medallion', medallionGeo, matBrass));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, L.handleBaseY + L.handleH * 0.82, L.rBolster * 0.82);
    animGroup.add(medallion);

    const matCrest = makeCanvasDecal('mat_duster_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#23272E';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 116px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('A', w * 0.5, h * 0.53, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('duster_brand_medallion_face', medallion, matCrest, [medallionRadius * 1.65, medallionRadius * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const coreY = ferruleY + L.ferruleH - 0.008 * S;
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const glowRingGeo = new THREE.TorusGeometry(L.rFerruleTop * 0.96, 0.0055 * S, 8, 22);
    const glowRing = makeMesh('duster_collar_glow_ring', glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    corePivot.add(glowRing);

    const plumePivotY = ferruleY + L.ferruleH - 0.012 * S;
    const plumePivot = markNamedPart(mountPivotAtLocal('plume_pivot', animGroup, [0, plumePivotY, 0], {
        role: 'plume_head', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-180, 180], z: [-12, 12] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.6 }
    }));

    const plushCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rFerruleTop * 0.88, 0],
        [L.rPlumeCore * 1.12, L.plumeCoreH * 0.36],
        [L.rPlumeCore * 1.24, L.plumeCoreH * 0.68],
        [L.rPlumeCore * 0.82, L.plumeCoreH * 0.92],
        [0, L.plumeCoreH]
    ], 18);
    const plushCore = markNamedPart(makeMesh('duster_plume_core', plushCoreGeo, matPlumeTip));
    plumePivot.add(plushCore);

    const plumeNodes = [plushCore];
    const featherStyle = colorway === 'pastel_microfiber' ? 'plume_phoenix' : 'avian_organic';

    for (let t = 0; t < L.plumeTiers; t++) {
        const u = L.plumeTiers > 1 ? t / (L.plumeTiers - 1) : 0.5;
        const count = Math.round(9 - u * 3);
        const tierY = 0.016 * S + u * (L.plumeCoreH * 0.72);
        const ringR = L.rFerruleTop * (0.68 - 0.36 * u);
        const tiltOut = (0.94 - u * 0.64);
        const fLen = L.featherLenBase * (1.06 - u * 0.16);
        const fW = (0.088 - u * 0.014) * S;
        const fThick = 0.011 * S;
        const fMat = t % 2 === 0 ? matPlumeMain : matPlumeTip;

        for (let i = 0; i < count; i++) {
            const jitterAz = (rand() - 0.5) * 0.16;
            const jitterTilt = (rand() - 0.5) * 0.09;
            const jitterRoll = (rand() - 0.5) * 0.22;
            const theta = ((i + (t % 2) * 0.5) / count) * Math.PI * 2 + jitterAz;
            const side = i % 2 === 0 ? 'l' : 'r';

            const fGeo = makeFeatherGeo(fLen, fW, fThick, {
                segL: 5,
                ringPts: 6,
                droop: 0.16 + (1 - u) * 0.12,
                curveX: (side === 'l' ? 1 : -1) * 0.04,
                side,
                asymmetry: 0.22,
                tipSharpness: 0.35,
                style: featherStyle
            });
            const fMesh = makeMesh(`duster_feather_t${t + 1}_${i + 1}`, fGeo, fMat);
            fMesh.rotation.order = 'YXZ';
            fMesh.rotation.set(-Math.PI * 0.5 + tiltOut + jitterTilt, theta, jitterRoll);
            fMesh.position.set(Math.sin(theta) * ringR, tierY, Math.cos(theta) * ringR);
            plumePivot.add(fMesh);
            plumeNodes.push(fMesh);
        }
    }

    for (let c = 0; c < 4; c++) {
        const theta = (c / 4) * Math.PI * 2 + 0.38;
        const crownGeo = makeFeatherGeo(L.featherLenBase * 0.84, 0.072 * S, 0.010 * S, {
            segL: 5, ringPts: 6, droop: 0.10, side: c % 2 === 0 ? 'l' : 'r',
            asymmetry: 0.18, tipSharpness: 0.30, style: featherStyle
        });
        const crownMesh = makeMesh(`duster_feather_crown_${c + 1}`, crownGeo, c % 2 === 0 ? matPlumeTip : matPlumeMain);
        crownMesh.rotation.order = 'YXZ';
        crownMesh.rotation.set(-Math.PI * 0.5 + 0.16 + (rand() - 0.5) * 0.06, theta, (rand() - 0.5) * 0.18);
        crownMesh.position.set(Math.sin(theta) * 0.012 * S, L.plumeCoreH * 0.82, Math.cos(theta) * 0.012 * S);
        plumePivot.add(crownMesh);
        plumeNodes.push(crownMesh);
    }

    const totalTopY = plumePivotY + L.plumeCoreH * 0.82 + L.featherLenBase * 0.88;
    addSocket('label_anchor', animGroup, [0, totalTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.handleBaseY + L.handleH * 0.36, 0], [0, 0, 0], { provides: 'tool' });

    addAutoCollider([handleMesh, pommelCap, ferrule], { name: 'col_duster_handle', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(plumeNodes, { name: 'col_duster_plume', type: 'sphere', parentNode: plumePivot, layer: 'prop' });
    if (L.hasStand && standNodes.length > 0) {
        addAutoCollider(standNodes, { name: 'col_duster_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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