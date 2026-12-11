// Asset: guardian_angel_wings | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: aquatic_flyer (3-Stage Z-Fold Avian + Wing-Tip Fan + Skinned Ribbons)
// Blueprint: Sculpted golden back harness + 3-tier shingled avian plumage + optional celestial halo, core crystal & ribbons

export const meta = {
    id: 'guardian_angel_wings',
    name: 'Guardian Angel Wings',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.92, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings', 'celestial_aura'],
    sceneTags: ['wings', 'wearable', 'angel', 'celestial', 'fantasy', 'paladin', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_gold', options: ['celestial_gold', 'seraph_dawn', 'moonlit_silver'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.05, min: 0.8, max: 1.3, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasHaloCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Guardian', values: { colorway: 'celestial_gold', pauldronsTier: 2, spanRatio: 1.05, foldAmount: 0.0, hasHaloCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Folded Sanctuary', values: { colorway: 'celestial_gold', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, hasHaloCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Seraphim', values: { colorway: 'seraph_dawn', pauldronsTier: 3, spanRatio: 1.3, foldAmount: 0.0, hasHaloCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Vigil', values: { colorway: 'moonlit_silver', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.1, hasHaloCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Silver Glide', values: { colorway: 'moonlit_silver', pauldronsTier: 1, spanRatio: 1.2, foldAmount: 0.3, hasHaloCrest: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['celestial_paladin_helm', 'guardian_halo_vfx', 'aegis_sanctuary_shield', 'seraphim_spear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeFeatherGeo, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, buildAvianWingPlumage,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_gold', 'seraph_dawn', 'moonlit_silver'], 'celestial_gold');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.05);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const hasHaloCrest = options.hasHaloCrest !== undefined ? Boolean(options.hasHaloCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, hasHaloCrest, nightMode, scale: S });

    const PALETTES = {
        celestial_gold: {
            primary: '#FFF8EC', covert: '#F2E2C4', tip: '#E6C27A',
            metal: '#D4A24C', leather: '#5A3A22', ribbon: '#FFF6E5', core: '#FF9E2C'
        },
        seraph_dawn: {
            primary: '#FFF3E4', covert: '#F5CBB6', tip: '#E8936E',
            metal: '#D68E68', leather: '#52302A', ribbon: '#C93B4B', core: '#FF6B4A'
        },
        moonlit_silver: {
            primary: '#EEF5FB', covert: '#C8DDF0', tip: '#8EBEEB',
            metal: '#B8C4D0', leather: '#38414F', ribbon: '#2F6FD6', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_gold;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.056 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        humerusLen: 0.35 * S * spanRatio,
        radiusLen: 0.42 * S * spanRatio,
        manusLen: 0.44 * S * spanRatio,
        rMedallion: 0.036 * S,
        rHalo: 0.145 * S,
        haloY: 0.275 * S
    });

    const matFeatherPrimary = makeMat('mat_feather_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeatherCovert = makeMat('mat_feather_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.66, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matFeatherTip = makeMat('mat_feather_tip', 'cloth_accent', {
        color: pal.tip, roughness: 0.56, metalness: 0.14
    });
    const matHarnessGold = makeMat('mat_harness_gold', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHarnessLeather = makeMat('mat_harness_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.78, metalness: 0.03, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCoreGem = makeMat('mat_core_gem', 'emissive_core', {
        color: pal.core, roughness: 0.10, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_guardian_sigil', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.72 : r * 0.28;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_gold;
        if (matByName.mat_feather_primary) matByName.mat_feather_primary.color.set(p.primary);
        if (matByName.mat_feather_covert) matByName.mat_feather_covert.color.set(p.covert);
        if (matByName.mat_feather_tip) matByName.mat_feather_tip.color.set(p.tip);
        if (matByName.mat_harness_gold) matByName.mat_harness_gold.color.set(p.metal);
        if (matByName.mat_harness_leather) matByName.mat_harness_leather.color.set(p.leather);
        if (matByName.mat_ribbon) matByName.mat_ribbon.color.set(p.ribbon);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(p.core);
            setDayEmissive(matByName.mat_core_gem, p.core, 0.25);
            setNightEmissive(matByName.mat_core_gem, p.core, 1.45);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubPlate = markNamedPart(makeMesh('harness_hub_plate', makeRoundedBox(0.21 * S, 0.26 * S, 0.056 * S, 0.020 * S, 2, 2.5), matHarnessGold));
    const hubMountPad = makeMesh('harness_mount_pad', makeRoundedBox(0.175 * S, 0.21 * S, 0.032 * S, 0.012 * S, 2, 2.4), matHarnessLeather);
    hubMountPad.position.set(0, 0, -0.036 * S);

    const hubCrestTop = makeMesh('harness_crest_top', makeRoundedBox(0.11 * S, 0.068 * S, 0.044 * S, 0.014 * S, 2, 2.5, 0.82), matHarnessGold);
    hubCrestTop.position.set(0, 0.142 * S, 0.010 * S);
    const hubCrestBot = makeMesh('harness_crest_bot', makeRoundedBox(0.088 * S, 0.062 * S, 0.038 * S, 0.012 * S, 2, 2.5, 1.25), matHarnessGold);
    hubCrestBot.position.set(0, -0.145 * S, 0.008 * S);
    hubBone.add(hubPlate, hubMountPad, hubCrestTop, hubCrestBot);

    const circlePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        circlePts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medallionBoss = makeMesh('harness_sigil_boss', makeBeveledExtrude(circlePts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matHarnessGold);
    medallionBoss.position.set(0, -0.072 * S, 0.028 * S);
    hubBone.add(medallionBoss);
    mountSurfaceDecal('harness_sigil_decal', medallionBoss, matSigilDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: hubBone
    });

    const rivetCoords = [[-0.072, 0.088], [0.072, 0.088], [-0.068, -0.088], [0.068, -0.088]];
    for (let i = 0; i < rivetCoords.length; i++) {
        const [rx, ry] = rivetCoords[i];
        const rivet = makeMesh(`harness_rivet_${i + 1}`, new THREE.SphereGeometry(0.011 * S, 8, 6), matHarnessGold);
        rivet.position.set(rx * S, ry * S, 0.027 * S);
        hubBone.add(rivet);
    }

    if (hasHaloCrest) {
        const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0.028 * S, 0.046 * S], {
            role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreGem = makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), matCoreGem, false);
        coreGem.scale.set(0.85, 1.18, 0.72);
        corePivot.add(coreGem);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const prong = makeMesh(`core_prong_${i + 1}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.036 * S, 0.004 * S, 2, 2.4), matHarnessGold);
            prong.position.set(Math.cos(ang) * 0.038 * S, 0.028 * S + Math.sin(ang) * 0.046 * S, 0.036 * S);
            hubBone.add(prong);
        }

        makeStrutBetween('halo_spine_strut', [0, 0.13 * S, 0.014 * S], [0, L.haloY - L.rHalo + 0.015 * S, 0.016 * S], [0.014 * S, 0.010 * S], matHarnessGold, {
            embed: 0.016 * S, radialSeg: 8, parent: hubBone
        });

        const haloRing = markNamedPart(makeMesh('harness_halo_ring', new THREE.TorusGeometry(L.rHalo, 0.012 * S, 10, 28), matHarnessGold));
        haloRing.position.set(0, L.haloY, 0.016 * S);
        hubBone.add(haloRing);

        const rayAngles = [-72, -36, 0, 36, 72];
        for (let i = 0; i < rayAngles.length; i++) {
            const rad = (rayAngles[i] * Math.PI) / 180;
            const rayLen = i === 2 ? 0.075 * S : (i === 1 || i === 3 ? 0.056 * S : 0.042 * S);
            const pA = [Math.sin(rad) * (L.rHalo - 0.006 * S), L.haloY + Math.cos(rad) * (L.rHalo - 0.006 * S), 0.016 * S];
            const pB = [Math.sin(rad) * (L.rHalo + rayLen), L.haloY + Math.cos(rad) * (L.rHalo + rayLen), 0.016 * S];
            makeStrutBetween(`halo_ray_${i + 1}`, pA, pB, [0.008 * S, 0.0025 * S], matHarnessGold, {
                embed: 0.006 * S, radialSeg: 6, parent: hubBone
            });
        }

        const ribbonSpecs = [
            { tag: 'l', x0: -0.056 * S, len: 0.36 * S, driftX: -0.048 * S, driftZ: 0.068 * S },
            { tag: 'r', x0: 0.060 * S, len: 0.28 * S, driftX: 0.036 * S, driftZ: 0.054 * S }
        ];
        for (const rs of ribbonSpecs) {
            const rPts = [
                [rs.x0, -0.105 * S, 0.016 * S],
                [rs.x0 + rs.driftX * 0.35, -0.105 * S - rs.len * 0.34, 0.016 * S + rs.driftZ * 0.45],
                [rs.x0 + rs.driftX * 0.72, -0.105 * S - rs.len * 0.68, 0.016 * S + rs.driftZ * 0.80],
                [rs.x0 + rs.driftX, -0.105 * S - rs.len, 0.016 * S + rs.driftZ]
            ];
            const rib = makeSkinnedTube(`sanctuary_ribbon_${rs.tag}`, rPts, [0.022 * S, 0.026 * S, 0.024 * S, 0.016 * S], matRibbon, {
                boneCount: 3, bonePrefix: `ribbon_${rs.tag}`, parent: hubBone, pinRoot: true,
                profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1], tubularSeg: 12, radialSeg: 6
            });
            rib.mesh.receiveShadow = false;
            const weight = makeMesh(`ribbon_weight_${rs.tag}`, makeRoundedBox(0.022 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4), matHarnessGold);
            weight.position.set(rib.tipLocalPos[0], rib.tipLocalPos[1], rib.tipLocalPos[2]);
            rib.tipBone.add(weight);
        }
    }

    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'avian', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        makeStrutBetween(`scapula_bridge_${side}`, [sgn * 0.075 * S, 0.02 * S, 0.004 * S], [sgn * L.scapulaHalfW, 0.04 * S, 0.012 * S], [0.024 * S, 0.020 * S], matHarnessGold, {
            embed: 0.018 * S, radialSeg: 8, parent: hubBone
        });

        const shCap = makeMesh(`wing_shoulder_cap_${side}`, makeRoundedBox(0.088 * S, 0.082 * S, 0.068 * S, 0.020 * S, 2, 2.5), matHarnessGold);
        shCap.position.set(sgn * 0.028 * S, 0.022 * S, 0.004 * S);
        const shGem = makeMesh(`wing_shoulder_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCoreGem, false);
        shGem.position.set(sgn * 0.032 * S, 0.026 * S, 0.036 * S);
        const humFiligree = makeMesh(`wing_humerus_filigree_${side}`, makeTaperedTube([[0, 0, 0.012 * S], [chain.humerusEndLocal[0], chain.humerusEndLocal[1] + 0.012 * S, chain.humerusEndLocal[2] + 0.012 * S]], [0.020 * S, 0.014 * S], 10, 8), matHarnessGold);
        chain.shoulderHost.add(shCap, shGem, humFiligree);

        const elKnuckle = makeMesh(`wing_elbow_knuckle_${side}`, makeRoundedBox(0.066 * S, 0.066 * S, 0.056 * S, 0.016 * S, 2, 2.5), matHarnessGold);
        const radFiligree = makeMesh(`wing_radius_filigree_${side}`, makeTaperedTube([[0, 0, 0.010 * S], [chain.radiusEndLocal[0], chain.radiusEndLocal[1] + 0.010 * S, chain.radiusEndLocal[2] + 0.010 * S]], [0.016 * S, 0.011 * S], 10, 8), matHarnessGold);
        chain.elbowHost.add(elKnuckle, radFiligree);

        const wrKnuckle = makeMesh(`wing_wrist_knuckle_${side}`, makeRoundedBox(0.054 * S, 0.054 * S, 0.048 * S, 0.014 * S, 2, 2.5), matHarnessGold);
        const wrSpur = makeMesh(`wing_wrist_spur_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.048 * S, 0.088 * S, 0.032 * S]], [0.014 * S, 0.004 * S], 8, 6), matHarnessGold);
        chain.wristHost.add(wrKnuckle, wrSpur);

        buildAvianWingPlumage(chain, {
            primary: matFeatherPrimary,
            covert: matFeatherCovert,
            tip: matFeatherTip,
            frame: matHarnessGold
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 6,
            chordScale: 1.08
        });

        const tipFanPivot = markNamedPart(makeBonePivot(`wing_tip_fan_${side}_pivot`, chain.wristHost, chain.manusEndLocal, {
            role: 'wing_tip_fan', kind: 'skinned_bone', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-25, 45] } : { z: [-45, 25] }
        }));
        const fanConfigs = [
            { len: 0.32 * S * spanRatio, w: 0.068 * S, pitchX: -0.22, zOff: 0.008 * S },
            { len: 0.36 * S * spanRatio, w: 0.072 * S, pitchX: 0.04, zOff: 0.000 },
            { len: 0.29 * S * spanRatio, w: 0.062 * S, pitchX: 0.30, zOff: -0.008 * S }
        ];
        for (let i = 0; i < fanConfigs.length; i++) {
            const fc = fanConfigs[i];
            const fGeo = makeFeatherGeo(fc.len, fc.w, 0.012 * S, { side, droop: 0.025 * S, style: 'avian_organic' });
            const fMesh = makeMesh(`wing_tip_primary_${i + 1}_${side}`, fGeo, i === 1 ? matFeatherTip : matFeatherPrimary);
            fMesh.position.set(-sgn * 0.015 * S, 0, fc.zOff);
            fMesh.rotation.set(fc.pitchX, sgn * (Math.PI * 0.5 - 0.14), 0);
            tipFanPivot.add(fMesh);
        }

        addSocket(`thruster_fx_${side}`, chain.shoulderHost, [sgn * 0.06 * S, -0.02 * S, 0.06 * S], [0, 0, 0], {
            accepts: ['vfx_thruster']
        });

        addCollider({
            name: `col_wing_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.52, chain.radiusEndLocal[1] * 0.5 - 0.14 * S, chain.radiusEndLocal[2] * 0.5],
            rot: [0, 0, sgn * -0.18],
            halfExtents: [L.radiusLen * 0.68, 0.30 * S, 0.08 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_wing_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [0.14 * S, 0.16 * S, 0.06 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.46 * S).toFixed(4))
        }
    });
}