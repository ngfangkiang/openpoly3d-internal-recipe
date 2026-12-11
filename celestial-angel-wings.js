// Asset: celestial_angel_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'celestial_angel_wings',
    name: 'Celestial Angel Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'angel', 'seraphim', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_seraph', options: ['ivory_seraph', 'dawn_archangel', 'lunar_cherub', 'obsidian_fallen'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.05, min: 0.8, max: 1.3, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasHaloCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Seraph Glide', values: { colorway: 'ivory_seraph', pauldronsTier: 2, spanRatio: 1.05, foldAmount: 0.0, hasHaloCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Sanctuary', values: { colorway: 'ivory_seraph', pauldronsTier: 1, spanRatio: 0.85, foldAmount: 0.7, hasHaloCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dawn Archangel', values: { colorway: 'dawn_archangel', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasHaloCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lunar Vigil', values: { colorway: 'lunar_cherub', pauldronsTier: 2, spanRatio: 1.15, foldAmount: 0.15, hasHaloCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Fallen', values: { colorway: 'obsidian_fallen', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.35, hasHaloCrest: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['seraphim_halo_crown', 'paladin_aegis_shield', 'celestial_battle_staff', 'radiant_feather_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeFeatherGeo, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_seraph', 'dawn_archangel', 'lunar_cherub', 'obsidian_fallen'], 'ivory_seraph');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.05);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasHaloCrest = options.hasHaloCrest !== undefined ? Boolean(options.hasHaloCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasHaloCrest, nightMode, scale: S });

    const PALETTES = {
        ivory_seraph: {
            plume: '#FFF8EC', covert: '#F2E5CE', tip: '#E8C882',
            gold: '#D4A24C', leather: '#6E4726', core: '#FF9E2C'
        },
        dawn_archangel: {
            plume: '#FFF2E6', covert: '#F3C7A8', tip: '#E87B6C',
            gold: '#DCA84E', leather: '#5A3A22', core: '#FF8A3D'
        },
        lunar_cherub: {
            plume: '#EEF5FB', covert: '#CBD9EC', tip: '#89B8E8',
            gold: '#B8C4D0', leather: '#3F4B5E', core: '#00E5FF'
        },
        obsidian_fallen: {
            plume: '#363C46', covert: '#4B5260', tip: '#8B3A52',
            gold: '#525964', leather: '#2A2D34', core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_seraph;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'paladin_knight'
    });
    const clr = evalWearableClearance('wings', {
        pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.062 * S, (clr.hubClearZ || 0.06) * S),
        hubY: (clr.pauldronClearY || 0.0) * S,
        scapulaHalfW: (clr.scapulaHalfW || 0.14) * S,
        humerusLen: 0.36 * S * spanRatio,
        radiusLen: 0.44 * S * spanRatio,
        manusLen: 0.48 * S * spanRatio,
        hubW: 0.23 * S,
        hubH: 0.27 * S,
        hubD: 0.056 * S,
        rHalo: 0.145 * S,
        rCore: 0.046 * S,
        rRivet: 0.011 * S,
        rCollar: 0.036 * S
    });

    const matPlume = makeMat('mat_wing_plume', 'cloth_accent', {
        color: pal.plume, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCovert = makeMat('mat_wing_covert', 'primary_surface', {
        color: pal.covert, roughness: 0.56, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matTip = makeMat('mat_wing_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.42, metalness: 0.14
    });
    const matGold = makeMat('mat_wing_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_harness_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matCore = makeMat('mat_wing_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_hub_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#2B2218';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E5B95C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3CF';
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const r1 = i % 2 === 0 ? rOut * 0.72 : rOut * 0.50;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang - 0.16) * rOut * 0.22, cy + Math.sin(ang - 0.16) * rOut * 0.22);
            ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx.lineTo(cx + Math.cos(ang + 0.16) * rOut * 0.22, cy + Math.sin(ang + 0.16) * rOut * 0.22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E5B95C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.32,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_seraph;
        if (matByName.mat_wing_plume) matByName.mat_wing_plume.color.set(p.plume);
        if (matByName.mat_wing_covert) matByName.mat_wing_covert.color.set(p.covert);
        if (matByName.mat_wing_tip) matByName.mat_wing_tip.color.set(p.tip);
        if (matByName.mat_wing_gold) matByName.mat_wing_gold.color.set(p.gold);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_wing_core) {
            matByName.mat_wing_core.color.set(p.core);
            setDayEmissive(matByName.mat_wing_core, p.core, 0.28);
            setNightEmissive(matByName.mat_wing_core, p.core, 1.45);
        }
        if (matByName.mat_hub_emblem) {
            setDayEmissive(matByName.mat_hub_emblem, p.core, 0.08);
            setNightEmissive(matByName.mat_hub_emblem, p.core, 0.55);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubShieldPts = [
        [0, 0.145 * S], [0.095 * S, 0.115 * S], [0.120 * S, 0.025 * S],
        [0.092 * S, -0.095 * S], [0, -0.155 * S],
        [-0.092 * S, -0.095 * S], [-0.120 * S, 0.025 * S], [-0.095 * S, 0.115 * S]
    ];
    const hubPlate = markNamedPart(makeMesh(
        'harness_hub_plate',
        makeBeveledExtrude(hubShieldPts, L.hubD, 0.012 * S, { cornerRadius: 0.018 * S, bevelSegments: 2 }),
        matGold
    ));
    hubBone.add(hubPlate);

    const hubRecess = makeMesh(
        'harness_hub_recess',
        makeRecessedPanel(0.155 * S, 0.185 * S, 0.026 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
        matGold
    );
    hubRecess.position.set(0, 0.005 * S, L.hubD * 0.5 + 0.008 * S);
    hubBone.add(hubRecess);

    const mountPadDepth = Math.max(0.024 * S, L.hubZ - L.hubD * 0.45);
    const hubMountPad = makeMesh(
        'harness_mount_pad',
        makeRoundedBox(0.18 * S, 0.21 * S, mountPadDepth, 0.012 * S, 2, 2.4),
        matLeather
    );
    hubMountPad.position.set(0, 0, -L.hubZ + mountPadDepth * 0.5);
    hubBone.add(hubMountPad);

    const mountBridge = makeMesh(
        'harness_mount_bridge',
        makeRoundedBox(0.13 * S, 0.15 * S, 0.036 * S, 0.009 * S, 2, 2.3),
        matGold
    );
    mountBridge.position.set(0, 0, -L.hubD * 0.45);
    hubBone.add(mountBridge);

    const lowerMedallion = makeMesh(
        'harness_lower_medallion',
        makeLatheProfile([
            [0, -0.010 * S], [0.044 * S, -0.010 * S], [0.048 * S, 0],
            [0.042 * S, 0.012 * S], [0, 0.012 * S]
        ], 18),
        matGold
    );
    lowerMedallion.rotation.x = Math.PI * 0.5;
    lowerMedallion.position.set(0, -0.095 * S, L.hubD * 0.5 + 0.016 * S);
    hubBone.add(lowerMedallion);

    mountSurfaceDecal('hub_sacred_emblem', lowerMedallion, matEmblem, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const rivetCoords = [
        [-0.078 * S, 0.092 * S], [0.078 * S, 0.092 * S],
        [-0.068 * S, -0.082 * S], [0.068 * S, -0.082 * S]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const rv = makeMesh(
            `harness_rivet_${i + 1}`,
            makeLatheProfile([[0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.010 * S], [0, 0.014 * S]], 8),
            matGold
        );
        rv.rotation.x = Math.PI * 0.5;
        rv.position.set(rivetCoords[i][0], rivetCoords[i][1], L.hubD * 0.5 + 0.004 * S);
        hubBone.add(rv);
    }

    for (const sgnRib of [-1, 1]) {
        const ribTag = sgnRib < 0 ? 'l' : 'r';
        const ribbon = makeMesh(
            `harness_tail_ribbon_${ribTag}`,
            makeTaperedTube([
                [sgnRib * 0.042 * S, -0.13 * S, 0.010 * S],
                [sgnRib * 0.068 * S, -0.24 * S, 0.026 * S],
                [sgnRib * 0.052 * S, -0.35 * S, 0.044 * S]
            ], [0.018 * S, 0.022 * S, 0.006 * S], 10, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1] }),
            matCovert
        );
        ribbon.rotation.z = (rand() - 0.5) * 0.05;
        hubBone.add(ribbon);
    }

    if (hasHaloCrest) {
        const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.028 * S, L.hubD * 0.5 + 0.036 * S], {
            role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreGem = makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false);
        coreGem.scale.set(0.85, 1.18, 0.65);
        corePivot.add(coreGem);

        for (let p = 0; p < 4; p++) {
            const ang = (p * Math.PI) / 2 + Math.PI * 0.25;
            const prong = makeMesh(
                `core_bezel_prong_${p + 1}`,
                makeRoundedBox(0.014 * S, 0.042 * S, 0.018 * S, 0.004 * S, 2, 2.3),
                matGold
            );
            prong.position.set(Math.cos(ang) * 0.034 * S, Math.sin(ang) * 0.040 * S, -0.008 * S);
            prong.rotation.z = ang - Math.PI * 0.5;
            corePivot.add(prong);
        }

        const haloCenterY = 0.30 * S;
        const haloCenterZ = 0.018 * S;
        makeStrutBetween('halo_stem_strut', [0, 0.125 * S, 0.008 * S], [0, haloCenterY - L.rHalo + 0.016 * S, haloCenterZ], [0.015 * S, 0.011 * S], matGold, { embed: 0.015 * S, parent: hubBone });

        const haloPts = [];
        const haloSegs = 24;
        for (let i = 0; i < haloSegs; i++) {
            const theta = (i / haloSegs) * Math.PI * 2;
            haloPts.push([
                Math.cos(theta) * L.rHalo,
                haloCenterY + Math.sin(theta) * L.rHalo,
                haloCenterZ
            ]);
        }
        const haloRing = markNamedPart(makeMesh(
            'celestial_halo_ring',
            makeTaperedTube(haloPts, 0.012 * S, 28, 8, { closed: true }),
            matGold
        ));
        hubBone.add(haloRing);

        for (let r = 0; r < 6; r++) {
            const ang = -Math.PI * 0.15 + (r / 5) * Math.PI * 1.3;
            const rayLen = (r === 2 || r === 3) ? 0.085 * S : 0.058 * S;
            const p0 = [
                Math.cos(ang) * (L.rHalo - 0.008 * S),
                haloCenterY + Math.sin(ang) * (L.rHalo - 0.008 * S),
                haloCenterZ
            ];
            const p1 = [
                Math.cos(ang) * (L.rHalo + rayLen),
                haloCenterY + Math.sin(ang) * (L.rHalo + rayLen),
                haloCenterZ + 0.006 * S
            ];
            hubBone.add(makeMesh(`halo_sun_ray_${r + 1}`, makeTaperedTube([p0, p1], [0.010 * S, 0.0025 * S], 6, 6), matGold));
        }
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount',
            wingType: 'avian',
            scale: S,
            scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        const sgn = chain.sgn;

        makeStrutBetween(
            `harness_scapula_bridge_${side}`,
            [sgn * 0.085 * S, 0.045 * S, 0.0],
            [sgn * L.scapulaHalfW, 0.055 * S, 0.0],
            [0.026 * S, 0.022 * S],
            matGold,
            { embed: 0.018 * S, parent: hubBone }
        );

        const socketCollar = makeMesh(
            `wing_socket_collar_${side}`,
            makeLatheProfile([
                [0, -0.022 * S], [L.rCollar, -0.022 * S], [L.rCollar * 1.15, 0],
                [L.rCollar * 0.92, 0.024 * S], [0, 0.024 * S]
            ], 12),
            matGold
        );
        socketCollar.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        chain.shoulderHost.add(socketCollar);

        const shCap = makeMesh(
            `wing_shoulder_cap_${side}`,
            makeRoundedBox(0.095 * S, 0.082 * S, 0.074 * S, 0.022 * S, 2, 2.5),
            matGold
        );
        shCap.position.set(sgn * 0.036 * S, 0.024 * S, 0.006 * S);
        const shCrest = makeMesh(
            `wing_shoulder_filigree_${side}`,
            makeTaperedTube([
                [0, 0.048 * S, 0.018 * S],
                [sgn * 0.09 * S, 0.085 * S, 0.024 * S],
                [sgn * 0.16 * S, 0.068 * S, 0.012 * S]
            ], [0.016 * S, 0.012 * S, 0.004 * S], 10, 6),
            matGold
        );
        chain.shoulderHost.add(shCap, shCrest);

        const elKnuckle = makeMesh(
            `wing_elbow_knuckle_${side}`,
            makeRoundedBox(0.068 * S, 0.066 * S, 0.058 * S, 0.018 * S, 2, 2.5),
            matGold
        );
        const elFiligree = makeMesh(
            `wing_elbow_filigree_${side}`,
            makeTaperedTube([
                [0, 0.022 * S, 0.016 * S],
                [sgn * 0.075 * S, 0.058 * S, 0.024 * S],
                [sgn * 0.13 * S, 0.032 * S, 0.014 * S]
            ], [0.013 * S, 0.009 * S, 0.003 * S], 8, 6),
            matGold
        );
        chain.elbowHost.add(elKnuckle, elFiligree);

        const wrKnuckle = makeMesh(
            `wing_wrist_knuckle_${side}`,
            makeRoundedBox(0.056 * S, 0.054 * S, 0.048 * S, 0.014 * S, 2, 2.5),
            matGold
        );
        const wrSpur = makeMesh(
            `wing_wrist_alula_spur_${side}`,
            makeTaperedTube([
                [0, 0.012 * S, 0.010 * S],
                [sgn * 0.045 * S, 0.088 * S, 0.034 * S],
                [sgn * 0.072 * S, 0.125 * S, 0.026 * S]
            ], [0.014 * S, 0.009 * S, 0.003 * S], 8, 6),
            matGold
        );
        chain.wristHost.add(wrKnuckle, wrSpur);

        buildAvianWingPlumage(chain, {
            primary: matPlume,
            covert: matCovert,
            tip: matTip,
            frame: matGold
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 6,
            chordScale: 1.06
        });

        const tipFanPivot = markNamedPart(makeBonePivot(
            `wing_tip_fan_${side}_pivot`,
            chain.wristHost,
            chain.manusEndLocal,
            {
                role: 'wing_tip_fan',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-25, 45] } : { z: [-45, 25] }
            }
        ));

        for (let f = 0; f < 3; f++) {
            const fLen = (0.34 - f * 0.055) * S * spanRatio;
            const fWid = (0.064 - f * 0.006) * S;
            const featherGeo = makeFeatherGeo(fLen, fWid, 0.009 * S, {
                side, droop: 0.024 * S, curveX: sgn * 0.022 * S, style: 'avian_organic'
            });
            const tipMat = f === 0 ? matCore : matTip;
            const tipFeather = makeMesh(`wing_tip_primary_${f + 1}_${side}`, featherGeo, tipMat);
            tipFeather.rotation.y = sgn * (Math.PI * 0.46 - f * 0.16);
            tipFeather.rotation.x = 0.18 + f * 0.14;
            tipFeather.position.set(-sgn * 0.015 * S, -f * 0.026 * S, (f - 1) * 0.010 * S);
            tipFanPivot.add(tipFeather);
        }

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.15 * S, chain.radiusEndLocal[2] * 0.5],
            rot: [0, 0, sgn * 0.18],
            halfExtents: [L.radiusLen * 0.68, 0.30 * S, 0.09 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0.02 * S, 0],
        halfExtents: [0.15 * S, 0.17 * S, 0.065 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.48 * S).toFixed(4))
        }
    });
}