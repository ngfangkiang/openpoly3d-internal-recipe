// Asset: retro_roller_skates | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Pair of retro quad roller skates with spinning urethane wheels, alloy trucks, laces, wing patches, and optional showcase plinth.

export const meta = {
    id: 'retro_roller_skates',
    name: 'Retro Quad Roller Skates',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'spinning_wheels'],
    sceneTags: ['roller_skates', 'retro', 'quad_skates', 'footwear', 'product', 'ecommerce', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'miami_pastel', options: ['miami_pastel', 'sunset_disco', 'midnight_jam'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bootHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.52, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasWingPatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Miami Pastel Classic', values: { colorway: 'miami_pastel', accentColor: '', bootHeight: 0.44, hasPedestal: true, hasWingPatch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low-Cut Jam Pair', values: { colorway: 'midnight_jam', accentColor: '', bootHeight: 0.36, hasPedestal: false, hasWingPatch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunset High-Top', values: { colorway: 'sunset_disco', accentColor: '', bootHeight: 0.52, hasPedestal: true, hasWingPatch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Rink Glow', values: { colorway: 'midnight_jam', accentColor: '#00E5FF', bootHeight: 0.44, hasPedestal: true, hasWingPatch: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Disco Display', values: { colorway: 'sunset_disco', accentColor: '#FF9E2C', bootHeight: 0.40, hasPedestal: true, hasWingPatch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['retro_skateboard_deck', 'vintage_boombox_stereo', 'neon_arcade_sneakers', 'disco_mirror_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['miami_pastel', 'sunset_disco', 'midnight_jam'], 'miami_pastel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bootHeight = clamp(options.bootHeight, 0.36, 0.52, 0.44);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasWingPatch = options.hasWingPatch !== undefined ? Boolean(options.hasWingPatch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bootHeight, hasPedestal, hasWingPatch, nightMode, scale: S });

    const PALETTES = {
        miami_pastel: {
            boot: '#FFF6E5', stripe: '#FF6B8B', lace: '#4ECDC4', wheel: '#FF6B8B',
            rubber: '#4ECDC4', alloy: '#B8C4D0', wood: '#9C6B3F', plinth: '#2A303B', glow: '#00E5FF'
        },
        sunset_disco: {
            boot: '#E86A33', stripe: '#FFF6E5', lace: '#F4B942', wheel: '#F4B942',
            rubber: '#5A3A22', alloy: '#D4A24C', wood: '#6E4726', plinth: '#2F2520', glow: '#FF9E2C'
        },
        midnight_jam: {
            boot: '#2B3B5E', stripe: '#FF3B6B', lace: '#8FD3F4', wheel: '#FF3B6B',
            rubber: '#2E333B', alloy: '#8E9AA8', wood: '#5A3A22', plinth: '#20242E', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.miami_pastel;
    const glowHex = resolveHex(accentColor, pal.glow);
    const wheelHex = resolveHex(accentColor, pal.wheel);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.96 * S,
        plinthH: 0.13 * S,
        plinthD: 0.78 * S,
        deckY: hasPedestal ? 0.128 * S : 0,
        rWheel: 0.066 * S,
        wheelW: 0.056 * S,
        trackHalfX: 0.108 * S,
        axleFrontZ: 0.145 * S,
        axleRearZ: -0.145 * S,
        plateY: 0.155 * S,
        plateH: 0.020 * S,
        plateW: 0.158 * S,
        plateL: 0.44 * S,
        soleY: 0.178 * S,
        soleH: 0.028 * S,
        heelH: 0.054 * S,
        bootH: bootHeight * S,
        bootW: 0.168 * S,
        bootL: 0.45 * S,
        rToeStop: 0.040 * S,
        rEyelet: 0.011 * S,
        rPom: 0.044 * S,
        hasPedestal,
        hasWingPatch
    });

    const matBoot = makeMat('mat_skate_boot', 'primary_surface', {
        color: pal.boot, roughness: 0.44, metalness: 0.04, microKind: 'leather', hdrClearcoat: 0.22
    });
    const matStripe = makeMat('mat_skate_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLace = makeMat('mat_skate_lace', 'cloth_accent', {
        color: pal.lace, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWheel = makeMat('mat_skate_wheel', 'secondary_trim', {
        color: wheelHex, roughness: 0.16, metalness: 0.06, hdrClearcoat: 0.78, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_skate_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matAlloy = makeMat('mat_skate_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_skate_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matPlinth = makeMat('mat_skate_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_skate_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.miami_pastel;
        const g = rHex(applied.accentColor, p.glow);
        const w = rHex(applied.accentColor, p.wheel);
        if (matByName.mat_skate_boot) matByName.mat_skate_boot.color.set(p.boot);
        if (matByName.mat_skate_stripe) matByName.mat_skate_stripe.color.set(p.stripe);
        if (matByName.mat_skate_lace) matByName.mat_skate_lace.color.set(p.lace);
        if (matByName.mat_skate_wheel) matByName.mat_skate_wheel.color.set(w);
        if (matByName.mat_skate_rubber) matByName.mat_skate_rubber.color.set(p.rubber);
        if (matByName.mat_skate_alloy) matByName.mat_skate_alloy.color.set(p.alloy);
        if (matByName.mat_skate_wood) matByName.mat_skate_wood.color.set(p.wood);
        if (matByName.mat_skate_plinth) matByName.mat_skate_plinth.color.set(p.plinth);
        if (matByName.mat_skate_glow) {
            matByName.mat_skate_glow.color.set(g);
            setDayEmissive(matByName.mat_skate_glow, g, 0.25);
            setNightEmissive(matByName.mat_skate_glow, g, 1.45);
        }
    });

    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'skate_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const topPad = makeMesh(
            'skate_plinth_top_pad',
            makeRecessedPanel(L.plinthW * 0.88, 0.022 * S, L.plinthD * 0.86, 0.036 * S, 0.010 * S, 0.006 * S, { upAxis: '+y' }),
            matPlinth
        );
        topPad.position.set(0, L.plinthH + 0.002 * S, 0);
        animGroup.add(topPad);

        const glowStrip = makeMesh(
            'skate_plinth_led_strip',
            makeRoundedBox(L.plinthW * 0.94, 0.012 * S, L.plinthD * 0.94, 0.005 * S, 2, 2.4),
            matGlow, false
        );
        glowStrip.position.set(0, L.plinthH * 0.42, 0);
        animGroup.add(glowStrip);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`skate_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matAlloy);
                foot.position.set(sx * L.plinthW * 0.40, 0.012 * S, sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'skate_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matAlloy
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_skate_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141821';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('QUAD 84 · RETRO', w * 0.5, h * 0.42, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('URETHANE 78A · ABEC-7', w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('skate_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const hw = L.wheelW * 0.5;
    const rW = L.rWheel;
    const wheelGeo = makeLatheProfile([
        [0, -hw], [rW * 0.48, -hw], [rW * 0.54, -hw * 0.68], [rW * 0.84, -hw * 0.96],
        [rW * 0.96, -hw * 0.86], [rW, -hw * 0.48], [rW, hw * 0.48],
        [rW * 0.96, hw * 0.86], [rW * 0.84, hw * 0.96], [rW * 0.54, hw * 0.68],
        [rW * 0.48, hw], [0, hw]
    ], lodSeg(16, 10));
    wheelGeo.rotateZ(Math.PI * 0.5);

    const hubCoreGeo = new THREE.TorusGeometry(rW * 0.44, 0.0085 * S, 8, lodSeg(16, 10));
    hubCoreGeo.rotateY(Math.PI * 0.5);

    const nutGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.014 * S, 6);
    nutGeo.rotateZ(Math.PI * 0.5);

    const bushingGeo = makeLatheProfile([
        [0, -0.018 * S], [0.019 * S, -0.018 * S], [0.022 * S, 0], [0.019 * S, 0.018 * S], [0, 0.018 * S]
    ], lodSeg(10, 8));

    const toeStopGeo = makeLatheProfile([
        [0, 0], [L.rToeStop * 0.86, 0], [L.rToeStop, 0.010 * S],
        [L.rToeStop * 0.94, 0.036 * S], [L.rToeStop * 0.64, 0.056 * S], [0, 0.058 * S]
    ], lodSeg(14, 10));

    const plateProfile = [
        [-L.plateW * 0.36, -L.plateL * 0.50], [L.plateW * 0.36, -L.plateL * 0.50],
        [L.plateW * 0.44, -L.plateL * 0.16], [L.plateW * 0.50, L.plateL * 0.22],
        [L.plateW * 0.40, L.plateL * 0.46], [0, L.plateL * 0.52],
        [-L.plateW * 0.40, L.plateL * 0.46], [-L.plateW * 0.50, L.plateL * 0.22],
        [-L.plateW * 0.44, -L.plateL * 0.16]
    ];
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plateProfile, L.plateH, 0.005 * S, {
        axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
    }));

    const wingProfile = [
        [-0.070 * S, -0.028 * S], [0.050 * S, -0.024 * S], [0.075 * S, 0.002 * S],
        [0.032 * S, 0.006 * S], [0.064 * S, 0.024 * S], [0.015 * S, 0.024 * S],
        [0.044 * S, 0.044 * S], [-0.040 * S, 0.038 * S], [-0.074 * S, 0.004 * S]
    ];
    const wingGeo = makeBeveledExtrude(wingProfile, 0.014 * S, 0.003 * S, {
        axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
    });

    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0038 * S, 6, 10);
    const pomGeo = makeSmoothBlob(L.rPom, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 5.5, seed: 17 });

    const buildSingleSkate = (tag, outSign, posXYZ, rotY) => {
        const skateGroup = makeGroup(`skate_${tag}_group`);
        skateGroup.position.set(posXYZ[0], posXYZ[1], posXYZ[2]);
        skateGroup.rotation.y = rotY;
        animGroup.add(skateGroup);

        for (const [axTag, az] of [['f', L.axleFrontZ], ['r', L.axleRearZ]]) {
            const axlePivot = mountPivotAtLocal(`axle_${tag}_${axTag}_pivot`, skateGroup, [0, L.rWheel, az], {
                role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] },
                idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
            });
            if (tag === 'l') markNamedPart(axlePivot);

            for (const [wTag, sx] of [['l', 1], ['r', -1]]) {
                const wx = sx * L.trackHalfX;
                const wheelMesh = makeMesh(`skate_${tag}_wheel_${axTag}_${wTag}`, wheelGeo, matWheel);
                wheelMesh.position.set(wx, 0, 0);
                axlePivot.add(wheelMesh);

                const coreRing = makeMesh(`skate_${tag}_led_${axTag}_${wTag}`, hubCoreGeo, matGlow, false);
                coreRing.position.set(wx + sx * (hw * 0.72), 0, 0);
                axlePivot.add(coreRing);

                const nut = makeMesh(`skate_${tag}_nut_${axTag}_${wTag}`, nutGeo, matAlloy);
                nut.position.set(wx + sx * (hw * 0.88), 0, 0);
                axlePivot.add(nut);
            }

            makeStrutBetween(
                `skate_${tag}_axle_rod_${axTag}`,
                [-L.trackHalfX, L.rWheel, az], [L.trackHalfX, L.rWheel, az],
                0.011 * S, matAlloy, { embed: 0.014 * S, radialSeg: 8, parent: skateGroup }
            );

            const truckHanger = makeMesh(
                `skate_${tag}_truck_${axTag}`,
                makeRoundedBox(L.trackHalfX * 1.16, 0.030 * S, 0.034 * S, 0.008 * S, 2, 2.4),
                matAlloy
            );
            truckHanger.position.set(0, L.rWheel + 0.006 * S, az);
            skateGroup.add(truckHanger);

            const kpDir = axTag === 'f' ? -1 : 1;
            const plateAnchorZ = az + kpDir * 0.026 * S;
            makeStrutBetween(
                `skate_${tag}_kingpin_${axTag}`,
                [0, L.rWheel + 0.005 * S, az], [0, L.plateY, plateAnchorZ],
                0.010 * S, matAlloy, { embed: 0.014 * S, radialSeg: 8, parent: skateGroup }
            );
            makeStrutBetween(
                `skate_${tag}_pivot_pin_${axTag}`,
                [0, L.rWheel + 0.010 * S, az], [0, L.plateY, az - kpDir * 0.044 * S],
                0.009 * S, matAlloy, { embed: 0.012 * S, radialSeg: 8, parent: skateGroup }
            );

            const bushing = makeMesh(`skate_${tag}_bushing_${axTag}`, bushingGeo, matRubber);
            bushing.position.set(0, L.rWheel + 0.044 * S, (az + plateAnchorZ) * 0.5);
            bushing.rotation.x = kpDir * 0.28;
            skateGroup.add(bushing);
        }

        const toeStop = makeMesh(`skate_${tag}_toe_stop`, toeStopGeo, matRubber);
        toeStop.position.set(0, 0.032 * S, L.plateL * 0.48 + 0.016 * S);
        toeStop.rotation.x = -0.34;
        skateGroup.add(toeStop);
        makeStrutBetween(
            `skate_${tag}_toe_stem`,
            [0, 0.072 * S, L.plateL * 0.46 + 0.006 * S],
            [0, L.plateY + 0.004 * S, L.plateL * 0.40],
            0.011 * S, matAlloy, { embed: 0.016 * S, radialSeg: 8, parent: skateGroup }
        );

        const baseplate = markNamedPart(makeMesh(`skate_${tag}_baseplate`, plateGeo, matAlloy));
        baseplate.position.set(0, L.plateY, 0);
        skateGroup.add(baseplate);

        const midsole = makeMesh(
            `skate_${tag}_midsole`,
            makeRoundedBox(L.bootW * 1.04, L.soleH, L.bootL * 0.98, 0.012 * S, 2, 2.5),
            matRubber
        );
        midsole.position.set(0, L.soleY, 0.004 * S);
        skateGroup.add(midsole);

        const heelBlock = makeMesh(
            `skate_${tag}_heel_block`,
            makeRoundedBox(L.bootW * 0.90, L.heelH, L.bootL * 0.36, 0.014 * S, 2, 2.5),
            matWood
        );
        heelBlock.position.set(0, L.soleY + L.heelH * 0.42, -L.bootL * 0.31);
        skateGroup.add(heelBlock);

        const bootBaseY = L.soleY + L.soleH * 0.42;
        const vampPath = [
            [0, bootBaseY + 0.056 * S, -L.bootL * 0.43],
            [0, bootBaseY + 0.068 * S, -L.bootL * 0.14],
            [0, bootBaseY + 0.062 * S, L.bootL * 0.14],
            [0, bootBaseY + 0.044 * S, L.bootL * 0.38],
            [0, bootBaseY + 0.028 * S, L.bootL * 0.48]
        ];
        const vampGeo = makeLoftSurface(vampPath, [
            { t: 0.0, profile: 'circle', scaleX: L.bootW * 0.40, scaleY: 0.062 * S },
            { t: 0.25, profile: 'circle', scaleX: L.bootW * 0.47, scaleY: 0.072 * S },
            { t: 0.60, profile: 'circle', scaleX: L.bootW * 0.50, scaleY: 0.068 * S },
            { t: 0.88, profile: 'circle', scaleX: L.bootW * 0.43, scaleY: 0.050 * S },
            { t: 1.0, profile: 'circle', scaleX: L.bootW * 0.20, scaleY: 0.026 * S }
        ], { tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(16, 10), normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const vampMesh = markNamedPart(makeMesh(`skate_${tag}_vamp`, vampGeo, matBoot));
        skateGroup.add(vampMesh);

        const shaftTopY = bootBaseY + L.bootH;
        const shaftPath = [
            [0, bootBaseY + 0.052 * S, -L.bootL * 0.24],
            [0, bootBaseY + L.bootH * 0.45, -L.bootL * 0.25],
            [0, bootBaseY + L.bootH * 0.78, -L.bootL * 0.27],
            [0, shaftTopY, -L.bootL * 0.29]
        ];
        const shaftGeo = makeLoftSurface(shaftPath, [
            { t: 0.0, profile: 'circle', scaleX: L.bootW * 0.46, scaleY: L.bootW * 0.56 },
            { t: 0.45, profile: 'circle', scaleX: L.bootW * 0.43, scaleY: L.bootW * 0.52 },
            { t: 0.82, profile: 'circle', scaleX: L.bootW * 0.45, scaleY: L.bootW * 0.54 },
            { t: 1.0, profile: 'circle', scaleX: L.bootW * 0.48, scaleY: L.bootW * 0.56 }
        ], { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(16, 10), normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const shaftMesh = makeMesh(`skate_${tag}_shaft`, shaftGeo, matBoot);
        skateGroup.add(shaftMesh);

        const collarPts = [];
        const cSeg = 16;
        for (let i = 0; i <= cSeg; i++) {
            const a = (i / cSeg) * Math.PI * 2;
            collarPts.push([
                Math.cos(a) * L.bootW * 0.47,
                shaftTopY - 0.008 * S + Math.sin(a) * 0.012 * S,
                -L.bootL * 0.29 + Math.sin(a) * L.bootW * 0.55
            ]);
        }
        const collarMesh = makeMesh(
            `skate_${tag}_collar_pad`,
            makeTaperedTube(collarPts, 0.020 * S, lodSeg(18, 12), 8, { closed: true }),
            matStripe
        );
        skateGroup.add(collarMesh);

        const heelCap = makeMesh(
            `skate_${tag}_heel_counter`,
            makeRoundedBox(L.bootW * 0.82, 0.115 * S, 0.088 * S, 0.024 * S, 2, 2.4),
            matStripe
        );
        heelCap.position.set(0, bootBaseY + 0.095 * S, -L.bootL * 0.39);
        skateGroup.add(heelCap);

        const pullTabPts = [
            [0, shaftTopY - 0.026 * S, -L.bootL * 0.45],
            [0, shaftTopY + 0.026 * S, -L.bootL * 0.50],
            [0, shaftTopY + 0.044 * S, -L.bootL * 0.46],
            [0, shaftTopY - 0.008 * S, -L.bootL * 0.41]
        ];
        const pullTab = makeMesh(
            `skate_${tag}_pull_tab`,
            makeTaperedTube(pullTabPts, 0.010 * S, 10, 6, { profile: 'strap', aspect: 1.5, widthHint: [1, 0, 0] }),
            matLace
        );
        skateGroup.add(pullTab);

        const tongueH = L.bootH * 0.86;
        const tongue = makeMesh(
            `skate_${tag}_tongue`,
            makeRoundedBox(L.bootW * 0.52, tongueH, 0.028 * S, 0.010 * S, 2, 2.4),
            matStripe
        );
        tongue.position.set(0, bootBaseY + tongueH * 0.54 + 0.036 * S, -L.bootL * 0.07);
        tongue.rotation.x = 0.28;
        skateGroup.add(tongue);

        const laceRows = 5;
        for (let i = 0; i < laceRows; i++) {
            const u = i / (laceRows - 1);
            const ly = bootBaseY + 0.118 * S + u * (L.bootH - 0.145 * S);
            const lz = L.bootL * 0.10 - u * (L.bootL * 0.24);
            const lx = L.bootW * (0.28 - u * 0.02);

            for (const sx of [-1, 1]) {
                const eye = makeMesh(`skate_${tag}_eyelet_${i}_${sx > 0 ? 'l' : 'r'}`, eyeletGeo, matAlloy);
                eye.position.set(sx * lx, ly, lz);
                eye.rotation.y = sx * 0.52;
                skateGroup.add(eye);
            }

            if (i < laceRows - 1) {
                const uNext = (i + 1) / (laceRows - 1);
                const ly2 = bootBaseY + 0.118 * S + uNext * (L.bootH - 0.145 * S);
                const lz2 = L.bootL * 0.10 - uNext * (L.bootL * 0.24);
                const midY = (ly + ly2) * 0.5;
                const midZ = (lz + lz2) * 0.5 + 0.018 * S;
                const laceA = makeMesh(
                    `skate_${tag}_lace_a_${i}`,
                    makeTaperedTube([[-lx, ly, lz], [0, midY, midZ], [lx, ly2, lz2]], 0.0068 * S, 8, 6),
                    matLace
                );
                const laceB = makeMesh(
                    `skate_${tag}_lace_b_${i}`,
                    makeTaperedTube([[lx, ly, lz], [0, midY, midZ + 0.005 * S], [-lx, ly2, lz2]], 0.0068 * S, 8, 6),
                    matLace
                );
                skateGroup.add(laceA, laceB);
            }
        }

        const bowY = bootBaseY + L.bootH - 0.018 * S;
        const bowZ = -L.bootL * 0.125;
        for (const sx of [-1, 1]) {
            const loopPts = [
                [0, bowY, bowZ],
                [sx * 0.048 * S, bowY + 0.032 * S, bowZ + 0.022 * S],
                [sx * 0.062 * S, bowY - 0.008 * S, bowZ + 0.026 * S],
                [0, bowY - 0.004 * S, bowZ + 0.004 * S]
            ];
            skateGroup.add(makeMesh(`skate_${tag}_bow_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(loopPts, 0.0072 * S, 10, 6), matLace));
        }

        for (const sx of [-1, 1]) {
            for (let sIdx = 0; sIdx < 2; sIdx++) {
                const stripe = makeMesh(
                    `skate_${tag}_stripe_${sx > 0 ? 'l' : 'r'}_${sIdx}`,
                    makeRoundedBox(0.014 * S, 0.024 * S, 0.185 * S, 0.005 * S, 2, 2.4),
                    sIdx === 0 ? matStripe : matLace
                );
                stripe.position.set(sx * (L.bootW * 0.455), bootBaseY + (0.115 + sIdx * 0.038) * S, -0.02 * S - sIdx * 0.025 * S);
                stripe.rotation.x = -0.32;
                skateGroup.add(stripe);
            }
        }

        if (L.hasWingPatch) {
            const wing = markNamedPart(makeMesh(`skate_${tag}_wing_patch`, wingGeo, matLace));
            wing.position.set(outSign * (L.bootW * 0.475), bootBaseY + L.bootH * 0.72, -L.bootL * 0.25);
            wing.rotation.y = outSign > 0 ? 0 : Math.PI;
            skateGroup.add(wing);

            const strap = makeMesh(
                `skate_${tag}_ankle_strap`,
                makeRoundedBox(L.bootW * 0.98, 0.040 * S, 0.095 * S, 0.010 * S, 2, 2.4),
                matStripe
            );
            strap.position.set(0, bootBaseY + L.bootH * 0.74, -L.bootL * 0.19);
            strap.rotation.x = 0.14;
            skateGroup.add(strap);

            const buckle = makeMesh(
                `skate_${tag}_strap_buckle`,
                makeRoundedBox(0.018 * S, 0.048 * S, 0.046 * S, 0.005 * S, 2, 2.4),
                matAlloy
            );
            buckle.position.set(outSign * (L.bootW * 0.50), bootBaseY + L.bootH * 0.74, -L.bootL * 0.17);
            skateGroup.add(buckle);

            const pom = makeMesh(`skate_${tag}_toe_pom`, pomGeo, matStripe);
            pom.position.set(0, bootBaseY + 0.125 * S, L.bootL * 0.19);
            skateGroup.add(pom);
        }
    };

    buildSingleSkate('l', 1, [0.21 * S, L.deckY, 0.04 * S], 0.16);
    buildSingleSkate('r', -1, [-0.21 * S, L.deckY, -0.05 * S], -0.24);

    wheelGeo.dispose();
    hubCoreGeo.dispose();
    nutGeo.dispose();
    bushingGeo.dispose();
    toeStopGeo.dispose();
    plateGeo.dispose();
    wingGeo.dispose();
    eyeletGeo.dispose();
    pomGeo.dispose();

    const labelY = L.deckY + L.soleY + L.bootH + 0.14 * S;
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_skates_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}