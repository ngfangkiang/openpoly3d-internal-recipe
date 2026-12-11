// Asset: plated_brass_letter_opener | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Luxury plated brass letter opener with fluted walnut grip, faceted pommel gem, and optional display plinth.
export const meta = {
    id: 'plated_brass_letter_opener',
    name: 'Plated Brass Letter Opener',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'desk_stationery'],
    sceneTags: ['brass', 'letter_opener', 'stationery', 'luxury', 'ecommerce', 'desk', 'gilded'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'antique_bronze', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasOrnateGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Desk Showcase',
            values: { colorway: 'vintage_brass', accentColor: '', bladeLength: 0.62, hasDisplayStand: true, hasOrnateGuard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Desk Blade',
            values: { colorway: 'antique_bronze', accentColor: '', bladeLength: 0.48, hasDisplayStand: false, hasOrnateGuard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Executive Heirloom Set',
            values: { colorway: 'champagne_gold', accentColor: '', bladeLength: 0.78, hasDisplayStand: true, hasOrnateGuard: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Gallery Evening Display',
            values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', bladeLength: 0.68, hasDisplayStand: true, hasOrnateGuard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Standalone',
            values: { colorway: 'champagne_gold', accentColor: '#2EC486', bladeLength: 0.62, hasDisplayStand: false, hasOrnateGuard: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'brass_wax_seal_stamp',
        'walnut_fountain_pen_set',
        'gilded_desk_magnifying_glass',
        'leather_blotter_desk_pad'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'antique_bronze', 'champagne_gold'], 'vintage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.48, 0.78, 0.62);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasOrnateGuard = options.hasOrnateGuard !== undefined ? Boolean(options.hasOrnateGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, hasDisplayStand, hasOrnateGuard, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: { brass: '#D4A24C', satin: '#B58234', wood: '#5A3A22', velvet: '#4E1F2D', glow: '#FF9E2C' },
        antique_bronze: { brass: '#B68449', satin: '#8C6234', wood: '#3E2A1E', velvet: '#223A36', glow: '#2EC486' },
        champagne_gold: { brass: '#E4C37A', satin: '#C29D54', wood: '#2B2F3A', velvet: '#1F2B47', glow: '#E64865' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bladeLen = bladeLength * S;
    const handleLen = 0.36 * S;
    const pommelLen = 0.085 * S;
    const totalLen = bladeLen + handleLen + pommelLen;
    const openerShiftX = (handleLen + pommelLen - bladeLen) * 0.5;
    const footH = 0.028 * S;
    const plinthH = 0.115 * S;
    const plinthTopY = footH + plinthH - 0.008 * S;
    const openerY = hasDisplayStand ? (plinthTopY + 0.21 * S) : (0.12 * S);

    const L = strictLayout({
        S,
        bladeLen,
        bladeWBase: 0.056 * S,
        bladeWShoulder: 0.072 * S,
        bladeThick: 0.018 * S,
        handleLen,
        rHandleNeck: 0.026 * S,
        rHandleMid: 0.042 * S,
        rHandleEnd: 0.032 * S,
        pommelLen,
        rGuard: 0.048 * S,
        guardLen: 0.042 * S,
        totalLen,
        openerShiftX,
        footH,
        plinthW: Math.max(0.96 * S, totalLen * 0.94),
        plinthH,
        plinthD: 0.40 * S,
        plinthTopY,
        openerY,
        cradleHandleX: openerShiftX - handleLen * 0.48,
        cradleBladeX: openerShiftX + bladeLen * 0.34,
        labelY: openerY + (hasOrnateGuard ? 0.16 * S : 0.10 * S)
    });

    const matBrass = makeMat('mat_brass_plated', 'primary_surface', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.45, microKind: 'metal'
    });
    const matSatin = makeMat('mat_brass_satin', 'metal_hardware', {
        color: pal.satin, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matWood = makeMat('mat_walnut_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pommel_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brass_plated) matByName.mat_brass_plated.color.set(p.brass);
        if (matByName.mat_brass_satin) matByName.mat_brass_satin.color.set(p.satin);
        if (matByName.mat_walnut_wood) matByName.mat_walnut_wood.color.set(p.wood);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_pommel_gem) {
            matByName.mat_pommel_gem.color.set(g);
            setDayEmissive(matByName.mat_pommel_gem, g, 0.28);
            setNightEmissive(matByName.mat_pommel_gem, g, 1.45);
        }
    });

    const openerPivot = markNamedPart(mountPivotAtLocal('opener_pivot', animGroup, [L.openerShiftX, L.openerY, 0], {
        role: 'showcase_hero', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
    }));

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThick, 0.24));
    const bladeMain = markNamedPart(makeMesh('blade_main', bladeGeo, matBrass));
    bladeMain.rotation.set(0, Math.PI * 0.5, -Math.PI * 0.5);
    openerPivot.add(bladeMain);

    const ricassoLen = 0.088 * S;
    const ricassoMesh = markNamedPart(makeMesh(
        'blade_ricasso',
        makeRoundedBox(ricassoLen, L.bladeWBase * 1.12, L.bladeThick * 1.48, 0.006 * S, 2, roleProfile.smoothness),
        matSatin
    ));
    ricassoMesh.position.set(ricassoLen * 0.44, 0, 0);
    openerPivot.add(ricassoMesh);

    const matCrest = makeCanvasDecal('mat_blade_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3B2810';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = '#F7DF9C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(30, 30, w - 60, h - 60);
        ctx2d.fillStyle = '#3B2810';
        ctx2d.font = 'bold 74px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BR', w * 0.5, h * 0.52, w - 80);
    }, { width: 256, height: 160, roughness: 0.34, metalness: 0.45 });

    mountSurfaceDecal('blade_crest_f', ricassoMesh, matCrest, [ricassoLen * 0.72, L.bladeWBase * 0.78], {
        face: '+z', surfaceOffset: 0.003 * S, parent: openerPivot
    });
    mountSurfaceDecal('blade_crest_b', ricassoMesh, matCrest, [ricassoLen * 0.72, L.bladeWBase * 0.78], {
        face: '-z', surfaceOffset: 0.003 * S, parent: openerPivot
    });

    for (const [idx, sz] of [-1, 1].entries()) {
        const fullerPts = [
            [ricassoLen * 0.78, 0, sz * (L.bladeThick * 0.44)],
            [L.bladeLen * 0.38, 0, sz * (L.bladeThick * 0.38)],
            [L.bladeLen * 0.70, 0, sz * (L.bladeThick * 0.24)]
        ];
        const fullerMesh = makeMesh(
            idx === 0 ? 'blade_fuller_b' : 'blade_fuller_f',
            makeTaperedTube(fullerPts, [0.0065 * S, 0.0052 * S, 0.0022 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 0, sz] }),
            matSatin
        );
        openerPivot.add(fullerMesh);
    }

    const bolsterPts = [
        [0, -L.guardLen * 0.5],
        [L.rHandleNeck * 1.15, -L.guardLen * 0.5],
        [L.rGuard, -L.guardLen * 0.22],
        [L.rGuard * 1.06, 0],
        [L.rGuard, L.guardLen * 0.22],
        [L.rHandleNeck * 1.18, L.guardLen * 0.5],
        [0, L.guardLen * 0.5]
    ];
    const guardBolster = markNamedPart(makeMesh('guard_bolster_core', makeLatheProfile(bolsterPts, 20, [1.0, 1.0, 0.78]), matBrass));
    guardBolster.rotation.z = -Math.PI * 0.5;
    openerPivot.add(guardBolster);

    const ringPts = [
        [0, -0.009 * S], [L.rHandleNeck * 1.24, -0.009 * S], [L.rHandleNeck * 1.38, 0],
        [L.rHandleNeck * 1.24, 0.009 * S], [0, 0.009 * S]
    ];
    const ringGeo = makeLatheProfile(ringPts, 18, [1.0, 1.0, 0.84]);
    const guardRingF = makeMesh('guard_ring_front', ringGeo, matSatin);
    guardRingF.rotation.z = -Math.PI * 0.5;
    guardRingF.position.set(L.guardLen * 0.46, 0, 0);
    const guardRingR = makeMesh('guard_ring_rear', ringGeo, matSatin);
    guardRingR.rotation.z = -Math.PI * 0.5;
    guardRingR.position.set(-L.guardLen * 0.46, 0, 0);
    openerPivot.add(guardRingF, guardRingR);
    ringGeo.dispose();

    if (hasOrnateGuard) {
        const beadGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
        for (const [idx, sy] of [-1, 1].entries()) {
            const quillPts = [
                [0, sy * (L.rGuard * 0.72), 0],
                [-0.014 * S, sy * (L.rGuard * 1.48), 0],
                [0.016 * S, sy * (L.rGuard * 2.18), 0]
            ];
            const quill = makeMesh(
                idx === 0 ? 'guard_quill_bot' : 'guard_quill_top',
                makeTaperedTube(quillPts, [0.016 * S, 0.012 * S, 0.009 * S], 10, 8, { widthHint: [0, 0, 1] }),
                matBrass
            );
            const bead = makeMesh(idx === 0 ? 'guard_bead_bot' : 'guard_bead_top', beadGeo, matSatin);
            bead.position.set(0.018 * S, sy * (L.rGuard * 2.24), 0);
            openerPivot.add(quill, bead);
        }
        beadGeo.dispose();
    }

    const handlePts = [
        [0, 0],
        [L.rHandleNeck, 0],
        [L.rHandleNeck * 0.94, L.handleLen * 0.14],
        [L.rHandleMid * 0.96, L.handleLen * 0.42],
        [L.rHandleMid, L.handleLen * 0.58],
        [L.rHandleEnd * 1.06, L.handleLen * 0.84],
        [L.rHandleEnd, L.handleLen],
        [0, L.handleLen]
    ];
    const handleBody = markNamedPart(makeMesh('handle_body', makeLatheProfile(handlePts, 20, [1.0, 1.0, 0.84]), matBrass));
    handleBody.rotation.z = Math.PI * 0.5;
    openerPivot.add(handleBody);

    const inlayPts = [
        [0, L.handleLen * 0.16],
        [L.rHandleNeck * 1.04, L.handleLen * 0.16],
        [L.rHandleMid * 1.05, L.handleLen * 0.44],
        [L.rHandleMid * 1.08, L.handleLen * 0.58],
        [L.rHandleEnd * 1.12, L.handleLen * 0.82],
        [0, L.handleLen * 0.82]
    ];
    const handleInlay = markNamedPart(makeMesh('handle_inlay_sleeve', makeLatheProfile(inlayPts, 20, [1.0, 1.0, 0.84]), matWood));
    handleInlay.rotation.z = Math.PI * 0.5;
    openerPivot.add(handleInlay);

    const ferrulePts = [
        [0, -0.012 * S], [L.rHandleEnd * 1.16, -0.012 * S], [L.rHandleEnd * 1.28, 0],
        [L.rHandleEnd * 1.16, 0.012 * S], [0, 0.012 * S]
    ];
    const ferruleGeo = makeLatheProfile(ferrulePts, 18, [1.0, 1.0, 0.84]);
    const ferruleFront = makeMesh('handle_ferrule_front', ferruleGeo, matSatin);
    ferruleFront.rotation.z = Math.PI * 0.5;
    ferruleFront.position.set(-L.handleLen * 0.16, 0, 0);
    const ferruleRear = makeMesh('handle_ferrule_rear', ferruleGeo, matSatin);
    ferruleRear.rotation.z = Math.PI * 0.5;
    ferruleRear.position.set(-L.handleLen * 0.82, 0, 0);
    openerPivot.add(ferruleFront, ferruleRear);
    ferruleGeo.dispose();

    const ribAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (const [i, ang] of ribAngles.entries()) {
        const cy = Math.cos(ang);
        const cz = Math.sin(ang) * 0.84;
        const ribPts = [
            [-L.handleLen * 0.17, cy * (L.rHandleNeck * 1.06), cz * (L.rHandleNeck * 1.06)],
            [-L.handleLen * 0.50, cy * (L.rHandleMid * 1.09), cz * (L.rHandleMid * 1.09)],
            [-L.handleLen * 0.81, cy * (L.rHandleEnd * 1.13), cz * (L.rHandleEnd * 1.13)]
        ];
        openerPivot.add(makeMesh(`handle_rib_${i}`, makeTaperedTube(ribPts, [0.0045 * S, 0.0062 * S, 0.0045 * S], 10, 6), matBrass));
    }

    const pinGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const [si, sz] of [-1, 1].entries()) {
        for (const [pi, frac] of [0.36, 0.64].entries()) {
            const pin = makeMesh(`handle_pin_${si === 0 ? 'b' : 'f'}_${pi}`, pinGeo, matBrass);
            pin.position.set(-L.handleLen * frac, 0, sz * (L.rHandleMid * 0.88));
            openerPivot.add(pin);
        }
    }
    pinGeo.dispose();

    const pommelNeckPts = [
        [0, 0], [L.rHandleEnd * 1.08, 0], [L.rHandleEnd * 0.86, L.pommelLen * 0.28],
        [L.rHandleEnd * 1.24, L.pommelLen * 0.52], [0, L.pommelLen * 0.52]
    ];
    const pommelNeck = makeMesh('pommel_neck', makeLatheProfile(pommelNeckPts, 18, [1.0, 1.0, 0.86]), matSatin);
    pommelNeck.rotation.z = Math.PI * 0.5;
    pommelNeck.position.set(-L.handleLen + 0.008 * S, 0, 0);
    openerPivot.add(pommelNeck);

    const pommelCrownPts = [
        [0, L.pommelLen * 0.44], [L.rHandleEnd * 1.28, L.pommelLen * 0.48],
        [L.rHandleEnd * 1.38, L.pommelLen * 0.72], [L.rHandleEnd * 0.92, L.pommelLen * 0.96],
        [0, L.pommelLen]
    ];
    const pommelCrown = markNamedPart(makeMesh('pommel_crown', bakeConvexEdgeHighlight(makeLatheProfile(pommelCrownPts, 14, [1.0, 1.0, 0.86])), matBrass));
    pommelCrown.rotation.z = Math.PI * 0.5;
    pommelCrown.position.set(-L.handleLen + 0.008 * S, 0, 0);
    openerPivot.add(pommelCrown);

    const pommelBezel = makeMesh('pommel_bezel', new THREE.TorusGeometry(0.025 * S, 0.0065 * S, 8, 16), matSatin);
    pommelBezel.rotation.y = Math.PI * 0.5;
    pommelBezel.position.set(-L.handleLen - L.pommelLen * 0.86, 0, 0);
    openerPivot.add(pommelBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', openerPivot, [-L.handleLen - L.pommelLen * 0.94, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['x'], idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('pommel_gem_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGem, false));

    if (hasOrnateGuard) {
        const signetRing = makeMesh('pommel_signet_ring', new THREE.TorusGeometry(0.036 * S, 0.0065 * S, 8, 18), matBrass);
        signetRing.position.set(-L.handleLen - L.pommelLen * 0.68, -0.024 * S, 0);
        signetRing.rotation.z = 0.25;
        openerPivot.add(signetRing);
    }

    if (hasDisplayStand) {
        const plinthBase = markNamedPart(makeMesh(
            'stand_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, 2.6),
            matWood
        ));
        plinthBase.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
        animGroup.add(plinthBase);

        const footGeo = makeRoundedBox(0.105 * S, L.footH, 0.105 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.42), L.footH * 0.5, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthRim = makeMesh(
            'stand_brass_rim',
            makeRoundedBox(L.plinthW * 0.93, 0.018 * S, L.plinthD * 0.86, 0.008 * S, 2, 2.5),
            matSatin
        );
        plinthRim.position.set(0, L.plinthTopY + 0.004 * S, 0);
        animGroup.add(plinthRim);

        const velvetTray = markNamedPart(makeMesh(
            'stand_velvet_tray',
            makeRecessedPanel(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.68, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
            matVelvet
        ));
        velvetTray.position.set(0, L.plinthTopY + 0.014 * S, 0);
        animGroup.add(velvetTray);

        const plaqueBezel = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            makeRoundedBox(0.34 * S, 0.072 * S, 0.028 * S, 0.008 * S, 2, 2.5),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F7E7C4';
            ctx2d.font = 'bold 40px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PLATED BRASS', w * 0.5, h * 0.38, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 24px sans-serif';
            ctx2d.fillText('ATELIER EDITION · NO. 01', w * 0.5, h * 0.72, w - 72);
        }, {
            width: 512, height: 128, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaque, [0.30 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearBezel = makeMesh(
            'stand_rear_badge',
            makeRoundedBox(0.22 * S, 0.054 * S, 0.024 * S, 0.007 * S, 2, 2.5),
            matSatin
        );
        mountOnBounds(rearBezel, plinthBase, '-z', 0.010 * S, [0, 0, 0], animGroup);

        const cradleSpecs = [
            { tag: 'handle', x: L.cradleHandleX, topY: L.openerY - L.rHandleMid + 0.006 * S, halfSpanZ: 0.044 * S },
            { tag: 'blade', x: L.cradleBladeX, topY: L.openerY - L.bladeWShoulder * 0.44 + 0.006 * S, halfSpanZ: 0.030 * S }
        ];
        for (const c of cradleSpecs) {
            const stemH = Math.max(0.06 * S, c.topY - (L.plinthTopY + 0.004 * S));
            const basePts = [
                [0, 0], [0.048 * S, 0], [0.044 * S, 0.014 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]
            ];
            const cBase = makeMesh(`cradle_${c.tag}_base`, makeLatheProfile(basePts, 16), matSatin);
            cBase.position.set(c.x, L.plinthTopY + 0.002 * S, 0);

            const stemPts = [
                [0, 0], [0.020 * S, 0], [0.014 * S, stemH * 0.55], [0.018 * S, stemH], [0, stemH]
            ];
            const cStem = makeMesh(`cradle_${c.tag}_stem`, makeLatheProfile(stemPts, 14), matBrass);
            cStem.position.set(c.x, L.plinthTopY + 0.016 * S, 0);

            const yokePts = [
                [c.x, c.topY + 0.028 * S, -c.halfSpanZ],
                [c.x, c.topY - 0.004 * S, -c.halfSpanZ * 0.55],
                [c.x, c.topY - 0.010 * S, 0],
                [c.x, c.topY - 0.004 * S, c.halfSpanZ * 0.55],
                [c.x, c.topY + 0.028 * S, c.halfSpanZ]
            ];
            const cYoke = makeMesh(
                `cradle_${c.tag}_yoke`,
                makeTaperedTube(yokePts, [0.008 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.008 * S], 12, 8, { widthHint: [1, 0, 0] }),
                matBrass
            );
            const cPad = makeMesh(
                `cradle_${c.tag}_pad`,
                makeRoundedBox(0.028 * S, 0.012 * S, c.halfSpanZ * 1.18, 0.004 * S, 2, 2.4),
                matVelvet
            );
            cPad.position.set(c.x, c.topY - 0.002 * S, 0);
            animGroup.add(cBase, cStem, cYoke, cPad);
        }
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', openerPivot, [-L.handleLen * 0.5, 0, 0], [0, 0, -Math.PI * 0.5], { provides: 'tool' });

    addAutoCollider(animGroup, { name: 'col_letter_opener_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasDisplayStand) {
        addAutoCollider(openerPivot, { name: 'col_letter_opener_body', type: 'box', parentNode: openerPivot, layer: 'prop' });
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