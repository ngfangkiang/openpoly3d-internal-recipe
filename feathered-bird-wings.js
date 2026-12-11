// Asset: feathered_bird_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Wearable 3-stage Z-fold avian feathered wings with scapula harness, conformed straps & primary fan pivots.
// Rig: aquatic_flyer | Back-Mount Handedness (-X = Left, +X = Right) | Zeroed Rest Pose

export const meta = {
    id: 'feathered_bird_wings',
    name: 'Feathered Bird Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.90,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_back', 'foldable_wings'],
    sceneTags: ['wings', 'feathered', 'avian', 'bird', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'golden_eagle',
            options: ['golden_eagle', 'snowy_owl', 'scarlet_macaw', 'raven_night']
        },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasHarnessStraps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Eagle Soar',
            values: { colorway: 'golden_eagle', pauldronsTier: 1, spanRatio: 1.0, foldAmount: 0.0, hasHarnessStraps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Folded Owl Compact',
            values: { colorway: 'snowy_owl', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasHarnessStraps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Macaw Spread',
            values: { colorway: 'scarlet_macaw', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasHarnessStraps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Raven Glide',
            values: { colorway: 'raven_night', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, hasHarnessStraps: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Frost Glider',
            values: { colorway: 'snowy_owl', pauldronsTier: 2, spanRatio: 1.2, foldAmount: 0.4, hasHarnessStraps: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['feathered_ranger_hood', 'falconer_leather_quiver', 'avian_crest_circlet', 'golden_sky_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_eagle', 'snowy_owl', 'scarlet_macaw', 'raven_night'], 'golden_eagle');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasHarnessStraps = options.hasHarnessStraps !== undefined ? Boolean(options.hasHarnessStraps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasHarnessStraps, nightMode, scale: S });

    const PALETTES = {
        golden_eagle: {
            primary: '#6E4726',
            covert: '#9C6B3F',
            tip: '#FFF6E5',
            leather: '#5A3A22',
            metal: '#D4A24C',
            gem: '#FF9E2C'
        },
        snowy_owl: {
            primary: '#EEF5FB',
            covert: '#CBD6E2',
            tip: '#525964',
            leather: '#5A3A22',
            metal: '#B8C4D0',
            gem: '#00E5FF'
        },
        scarlet_macaw: {
            primary: '#C93B4B',
            covert: '#2F6FD6',
            tip: '#E6A832',
            leather: '#6E4726',
            metal: '#D4A24C',
            gem: '#FF9E2C'
        },
        raven_night: {
            primary: '#2E333B',
            covert: '#3D4658',
            tip: '#63708A',
            leather: '#2A262B',
            metal: '#8E9AA8',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_eagle;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.056 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        hubW: 0.21 * S,
        hubH: 0.24 * S,
        hubD: 0.054 * S,
        rMedallion: 0.046 * S,
        rGem: 0.032 * S,
        rRivet: 0.010 * S,
        humerusLen: 0.35 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio
    });

    const matPrimary = makeMat('mat_feather_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCovert = makeMat('mat_feather_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matTip = makeMat('mat_feather_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_harness_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_harness_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_crest_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_avian_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#3A2618';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.62);
        ctx.quadraticCurveTo(cx + rad * 0.36, cy - rad * 0.1, cx + rad * 0.14, cy + rad * 0.58);
        ctx.lineTo(cx, cy + rad * 0.32);
        ctx.lineTo(cx - rad * 0.14, cy + rad * 0.58);
        ctx.quadraticCurveTo(cx - rad * 0.36, cy - rad * 0.1, cx, cy - rad * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.52);
        ctx.lineTo(cx, cy + rad * 0.52);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_eagle;
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.primary);
        if (matByName.mat_feather_covert) matByName.mat_feather_covert.color.set(p.covert);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.tip);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_harness_metal) matByName.mat_harness_metal.color.set(p.metal);
        if (matByName.mat_crest_gem) {
            matByName.mat_crest_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_crest_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_crest_gem, p.gem, 1.35);
        }
    });

    // Central Scapula Harness Hub
    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.018 * S, 2, 2.5), matLeather));
    const hubBackPad = makeMesh('harness_mount_pad', makeRoundedBox(L.hubW * 0.78, L.hubH * 0.80, 0.032 * S, 0.010 * S, 2, 2.4), matLeather);
    hubBackPad.position.set(0, 0, -0.034 * S);

    const hubBezel = makeMesh('harness_hub_bezel', makeRoundedBox(L.hubW * 0.86, L.hubH * 0.86, 0.024 * S, 0.012 * S, 2, 2.5), matMetal);
    hubBezel.position.set(0, 0, 0.018 * S);

    const hubCrestTop = makeMesh('harness_crest_top', makeRoundedBox(0.095 * S, 0.056 * S, 0.036 * S, 0.012 * S, 2, 2.5), matMetal);
    hubCrestTop.position.set(0, L.hubH * 0.52, 0.008 * S);

    const hubCrestBot = makeMesh('harness_crest_bot', makeRoundedBox(0.078 * S, 0.052 * S, 0.034 * S, 0.010 * S, 2, 2.5), matMetal);
    hubCrestBot.position.set(0, -L.hubH * 0.52, 0.006 * S);

    const medallionDisc = makeMesh('harness_emblem_disc', new THREE.CylinderGeometry(L.rMedallion, L.rMedallion * 1.06, 0.022 * S, 16), matMetal);
    medallionDisc.rotation.x = Math.PI * 0.5;
    medallionDisc.position.set(0, -0.048 * S, 0.026 * S);

    const gemBezel = makeMesh('harness_gem_bezel', new THREE.CylinderGeometry(L.rGem * 1.24, L.rGem * 1.34, 0.024 * S, 8), matMetal);
    gemBezel.rotation.x = Math.PI * 0.5;
    gemBezel.position.set(0, 0.050 * S, 0.024 * S);

    hubBone.add(hubPlate, hubBackPad, hubBezel, hubCrestTop, hubCrestBot, medallionDisc, gemBezel);

    mountSurfaceDecal('harness_emblem_decal', medallionDisc, decalCrest, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false, parent: hubBone
    });

    for (const [rx, ry, tag] of [
        [-0.072 * S, 0.082 * S, 'tl'],
        [0.072 * S, 0.082 * S, 'tr'],
        [-0.072 * S, -0.082 * S, 'bl'],
        [0.072 * S, -0.082 * S, 'br']
    ]) {
        const rivet = makeMesh(`harness_rivet_${tag}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.016 * S, 8), matMetal);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(rx, ry, 0.028 * S);
        hubBone.add(rivet);
    }

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.050 * S, 0.040 * S], {
        role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false));

    if (hasHarnessStraps) {
        for (const [side, sgn] of [['l', -1], ['r', 1]]) {
            const startAnchor = [sgn * 0.068 * S, L.hubY + 0.078 * S, L.hubZ - 0.014 * S];
            const endAnchor = [sgn * 0.068 * S, L.hubY - 0.088 * S, L.hubZ - 0.014 * S];
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.036 * S,
                strapThick: 0.012 * S,
                inBackMountSpace: true
            });
            animGroup.add(markNamedPart(makeMesh(`harness_strap_${side}`, strapGeo, matLeather)));

            const buckleTop = makeMesh(`harness_buckle_top_${side}`, makeRoundedBox(0.042 * S, 0.030 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
            buckleTop.position.set(sgn * 0.070 * S, 0.080 * S, -0.006 * S);
            const buckleBot = makeMesh(`harness_buckle_bot_${side}`, makeRoundedBox(0.042 * S, 0.030 * S, 0.022 * S, 0.006 * S, 2, 2.4), matMetal);
            buckleBot.position.set(sgn * 0.070 * S, -0.086 * S, -0.006 * S);
            hubBone.add(buckleTop, buckleBot);

            const mantlePlumeGeo = makeFeatherGeo(0.24 * S, 0.068 * S, 0.012 * S, {
                side, droop: 0.04 * S, curveX: sgn * 0.025 * S, style: 'avian_organic'
            });
            const mantlePlume = makeMesh(`harness_mantle_plume_${side}`, mantlePlumeGeo, matCovert);
            mantlePlume.position.set(sgn * 0.052 * S, -0.095 * S, 0.016 * S);
            mantlePlume.rotation.set(Math.PI * 0.56, sgn * 0.14, sgn * 0.18);
            hubBone.add(mantlePlume);
        }
    }

    // Left (-X) & Right (+X) 3-Stage Z-Fold Avian Wings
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

        const shCollar = markNamedPart(makeMesh(`wing_shoulder_collar_${side}`, makeRoundedBox(0.084 * S, 0.078 * S, 0.064 * S, 0.020 * S, 2, 2.5), matLeather));
        shCollar.position.set(sgn * 0.024 * S, 0.014 * S, 0);
        const shTrim = makeMesh(`wing_shoulder_trim_${side}`, makeRoundedBox(0.058 * S, 0.054 * S, 0.070 * S, 0.014 * S, 2, 2.5), matMetal);
        shTrim.position.set(sgn * 0.016 * S, 0.014 * S, 0);
        chain.shoulderHost.add(shCollar, shTrim);

        const elCap = makeMesh(`wing_elbow_covert_cap_${side}`, makeRoundedBox(0.068 * S, 0.064 * S, 0.054 * S, 0.018 * S, 2, 2.5), matCovert);
        chain.elbowHost.add(elCap);

        const wrCap = makeMesh(`wing_wrist_covert_cap_${side}`, makeRoundedBox(0.058 * S, 0.054 * S, 0.046 * S, 0.016 * S, 2, 2.5), matCovert);
        chain.wristHost.add(wrCap);

        // Avian alula (bastard wing) thumb-feather cluster at wrist leading edge
        for (let a = 0; a < 2; a++) {
            const alulaGeo = makeFeatherGeo((0.16 - a * 0.03) * S * spanRatio, 0.044 * S, 0.010 * S, {
                side, droop: 0.018 * S, curveX: sgn * 0.015 * S, style: 'avian_organic'
            });
            const alula = makeMesh(`wing_alula_${a + 1}_${side}`, alulaGeo, a === 0 ? matTip : matCovert);
            alula.position.set(sgn * (0.018 + a * 0.016) * S, (0.024 - a * 0.012) * S, (0.014 + a * 0.008) * S);
            alula.rotation.set(-0.22 - a * 0.08, sgn * (Math.PI * 0.38 + a * 0.14), sgn * (-0.18 + a * 0.06));
            chain.wristHost.add(alula);
        }

        // Articulated primary tip fan pivot (mirrored L/R limits)
        const tipFanPivot = markNamedPart(makeBonePivot(`wing_tip_fan_${side}_pivot`, chain.wristHost, [0, 0, 0], {
            role: 'wing_tip_fan',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-25, 45] } : { z: [-45, 25] }
        }));

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matTip,
            frame: matLeather
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 7,
            featherThickness: 0.013 * S,
            chordScale: 1.08,
            includeLeadingArm: true,
            primaryHost: tipFanPivot
        });

        // Leading-edge organic ligament ridge bridge from hub to shoulder
        const hubBridge = makeMesh(`wing_scapula_bridge_${side}`, makeTaperedTube(
            [[sgn * 0.04 * S, 0.01 * S, 0], [sgn * L.scapulaHalfW, 0, 0]],
            [0.026 * S, 0.022 * S], 8, 8
        ), matLeather);
        hubBone.add(hubBridge);

        addCollider({
            name: `col_wing_${side}`,
            type: 'box',
            parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.15 * S, chain.radiusEndLocal[2] * 0.5],
            rot: [0, 0, sgn * 0.12],
            halfExtents: [L.radiusLen * 0.68, 0.30 * S, 0.08 * S],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({
        name: 'col_wing_hub',
        type: 'box',
        parentNode: hubBone,
        center: [0, 0, 0],
        halfExtents: [0.14 * S, 0.14 * S, 0.06 * S],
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
            foldedWidth: Number((0.46 * S).toFixed(4))
        }
    });
}