// Asset: cilia_swimming_fin | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Back-mounted bioluminescent cilia swimming fin with 3-stage Z-fold membrane, metachronal cilia filaments & dorsal hydro-core.

export const meta = {
    id: 'cilia_swimming_fin',
    name: 'Cilia Swimming Fin',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'foldable_wings', 'aquatic_propulsion'],
    sceneTags: ['wings', 'wearable', 'underwater', 'bioluminescent', 'aquatic', 'cilia', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'coral_reef', 'pelagic_gold'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        ciliaRows: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Glide', values: { colorway: 'abyssal_cyan', pauldronsTier: 2, spanRatio: 1.0, foldAmount: 0.0, ciliaRows: 6, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Streamlined Fold', values: { colorway: 'abyssal_cyan', pauldronsTier: 1, spanRatio: 0.8, foldAmount: 0.8, ciliaRows: 4, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Pelagic Grand Fin', values: { colorway: 'pelagic_gold', pauldronsTier: 3, spanRatio: 1.25, foldAmount: 0.0, ciliaRows: 8, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Dive', values: { colorway: 'abyssal_cyan', pauldronsTier: 2, spanRatio: 1.1, foldAmount: 0.2, ciliaRows: 8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Reef Sweeper', values: { colorway: 'coral_reef', pauldronsTier: 1, spanRatio: 1.15, foldAmount: 0.4, ciliaRows: 4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_diver_helm', 'bioluminescent_mantle_cape', 'hydro_jet_backpack', 'coral_trident_spear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeBackMountWingChain, makeSkinnedWingMembrane,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'coral_reef', 'pelagic_gold'], 'abyssal_cyan');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.25, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const ciliaRows = clampInt(options.ciliaRows, 4, 8, 6);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, spanRatio, foldAmount, ciliaRows, nightMode, scale: S });

    const PALETTES = {
        abyssal_cyan: { chitin: '#1E4E68', membrane: '#2FA4B8', cilia: '#8CF0F5', trim: '#25303A', hardware: '#B8C4D0', core: '#00E5FF' },
        coral_reef: { chitin: '#C94B5B', membrane: '#F08A78', cilia: '#FFE0B5', trim: '#3D2B35', hardware: '#D4A24C', core: '#FF3B6B' },
        pelagic_gold: { chitin: '#274C77', membrane: '#4A90B8', cilia: '#FCE29F', trim: '#2E333B', hardware: '#D4A24C', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('wings', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        hubZ: Math.max(0.056 * S, clr.hubClearZ * S),
        hubY: clr.pauldronClearY * S,
        scapulaHalfW: clr.scapulaHalfW * S,
        hubW: 0.21 * S,
        hubH: 0.26 * S,
        hubD: 0.052 * S,
        humerusLen: 0.30 * S * spanRatio,
        radiusLen: 0.36 * S * spanRatio,
        manusLen: 0.40 * S * spanRatio,
        rCore: 0.044 * S,
        rPin: 0.014 * S,
        rCiliaBase: 0.009 * S,
        rCiliaTip: 0.0022 * S,
        ciliaLen: 0.145 * S * Math.sqrt(spanRatio),
        ciliaRows
    });

    const matChitin = makeMat('mat_fin_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.44, metalness: 0.06, aoMode: 'cool', microKind: 'scales', clearcoat: 0.22, clearcoatRoughness: 0.35
    });
    const matMembrane = makeMat('mat_fin_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.68, metalness: 0.04, aoMode: 'cool', microKind: 'cloth_fold'
    });
    const matCilia = makeMat('mat_cilia_strand', 'organic_skin', {
        color: pal.cilia, roughness: 0.48, metalness: 0.04, aoMode: 'warm', microKind: 'hide_wrinkle'
    });
    const matTrim = makeMat('mat_fin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.02, aoMode: 'cool', microKind: 'rubber'
    });
    const matHardware = makeMat('mat_fin_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_bio_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGlass = makeMat('mat_bio_dome', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });

    const matHubDecal = makeCanvasDecal('decal_hydro_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#142634';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.14, cy + Math.sin(ang) * w * 0.14);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.34, cy + Math.sin(ang) * w * 0.34);
            ctx.stroke();
        }
        ctx.fillStyle = pal.cilia;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.45, metalness: 0.15,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        if (matByName.mat_fin_chitin) matByName.mat_fin_chitin.color.set(p.chitin);
        if (matByName.mat_fin_membrane) matByName.mat_fin_membrane.color.set(p.membrane);
        if (matByName.mat_cilia_strand) matByName.mat_cilia_strand.color.set(p.cilia);
        if (matByName.mat_fin_trim) matByName.mat_fin_trim.color.set(p.trim);
        if (matByName.mat_fin_hardware) matByName.mat_fin_hardware.color.set(p.hardware);
        if (matByName.mat_bio_core) {
            matByName.mat_bio_core.color.set(p.core);
            setDayEmissive(matByName.mat_bio_core, p.core, 0.28);
            setNightEmissive(matByName.mat_bio_core, p.core, 1.45);
        }
    });

    const hubBone = markNamedPart(makeBonePivot('harness_hub_pivot', animGroup, [0, L.hubY, L.hubZ], {
        role: 'wing_hub', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-10, 10] }
    }));

    const hubCarapace = markNamedPart(makeMesh(
        'harness_carapace',
        makeRoundedBox(L.hubW, L.hubH, L.hubD, 0.020 * S, { segments: 2, smoothness: 2.5, taper: 1.12 }),
        matChitin
    ));
    hubBone.add(hubCarapace);

    const hubMountPad = makeMesh(
        'harness_mount_pad',
        makeRoundedBox(0.155 * S, 0.195 * S, 0.032 * S, 0.011 * S, { segments: 2, smoothness: 2.4 }),
        matTrim
    );
    hubMountPad.position.set(0, 0, -0.038 * S);
    hubBone.add(hubMountPad);
    mountSurfaceDecal('harness_back_seal', hubMountPad, matHubDecal, [0.092 * S, 0.092 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: hubBone
    });

    for (const [idx, sx] of [-0.064 * S, 0.064 * S].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cushion = makeMesh(`harness_cushion_${tag}`, makeRoundedBox(0.042 * S, 0.14 * S, 0.018 * S, 0.007 * S, 2, 2.3), matTrim);
        cushion.position.set(sx, 0, -0.044 * S);
        const latch = makeMesh(`harness_latch_${tag}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.2), matHardware);
        latch.position.set(sx * 1.15, 0.088 * S, -0.020 * S);
        hubBone.add(cushion, latch);
    }

    const dorsalKeel = markNamedPart(makeMesh(
        'harness_dorsal_keel',
        makeTaperedTube(
            [[0, 0.105 * S, 0.008 * S], [0, 0.175 * S, 0.048 * S], [0, 0.235 * S, 0.072 * S]],
            [0.026 * S, 0.018 * S, 0.006 * S],
            10, 8, { profile: 'd_trim', aspect: 1.5, normalHint: [0, 0, 1] }
        ),
        matChitin
    ));
    const ventralTail = makeMesh(
        'harness_ventral_tail',
        makeTaperedTube(
            [[0, -0.105 * S, 0.008 * S], [0, -0.175 * S, 0.034 * S], [0, -0.225 * S, 0.046 * S]],
            [0.022 * S, 0.014 * S, 0.005 * S],
            8, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 0, 1] }
        ),
        matChitin
    );
    hubBone.add(dorsalKeel, ventralTail);

    for (let i = 0; i < 4; i++) {
        const t = i / 3;
        const yBase = (0.125 + t * 0.085) * S;
        const zBase = (0.018 + t * 0.042) * S;
        const plume = makeMesh(
            `hub_dorsal_cilia_${i + 1}`,
            makeTaperedTube(
                [[0, yBase, zBase], [0, yBase + 0.042 * S, zBase + 0.052 * S], [0, yBase + 0.058 * S, zBase + 0.095 * S]],
                [L.rCiliaBase * 0.85, L.rCiliaBase * 0.5, L.rCiliaTip],
                6, 5
            ),
            matCilia
        );
        hubBone.add(plume);
    }

    const coreBay = makeMesh(
        'harness_core_bay',
        makeRecessedPanel(0.135 * S, 0.135 * S, 0.036 * S, 0.020 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }),
        matHardware
    );
    coreBay.position.set(0, 0, 0.030 * S);
    hubBone.add(coreBay);

    for (const [rx, ry] of [[-0.052 * S, 0.052 * S], [0.052 * S, 0.052 * S], [-0.052 * S, -0.052 * S], [0.052 * S, -0.052 * S]]) {
        const rivet = makeMesh('hub_bezel_rivet', new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.014 * S, 8), matHardware);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.position.set(rx, ry, 0.047 * S);
        hubBone.add(rivet);
    }

    const corePivot = markNamedPart(makeBonePivot('core_pivot', hubBone, [0, 0, 0.044 * S], {
        role: 'energy_core', kind: 'skinned_bone', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('harness_core_gem', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matCore, false));

    const domeGeo = makeLatheProfile(
        [[0, 0], [0.048 * S, 0], [0.046 * S, 0.012 * S], [0.034 * S, 0.024 * S], [0.016 * S, 0.030 * S], [0, 0.032 * S]],
        14
    );
    const coreLens = makeMesh('harness_core_lens', domeGeo, matGlass, false);
    coreLens.rotation.x = Math.PI * 0.5;
    coreLens.position.set(0, 0, 0.046 * S);
    hubBone.add(coreLens);

    const siphonGeo = makeLatheProfile(
        [[0, 0], [0.016 * S, 0], [0.020 * S, 0.012 * S], [0.020 * S, 0.072 * S], [0.014 * S, 0.084 * S], [0, 0.084 * S]],
        12
    );
    const asymmSiphon = markNamedPart(makeMesh('asymm_siphon_vial', siphonGeo, matCore, false));
    asymmSiphon.position.set(-0.088 * S, 0.068 * S, 0.024 * S);
    asymmSiphon.rotation.z = 0.24;
    const asymmCap = makeMesh('asymm_siphon_cap', makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.2), matHardware);
    asymmCap.position.set(-0.106 * S, 0.148 * S, 0.024 * S);
    asymmCap.rotation.z = 0.24;
    const asymmBracket = makeMesh('asymm_siphon_bracket', makeRoundedBox(0.046 * S, 0.020 * S, 0.034 * S, 0.005 * S, 2, 2.2), matHardware);
    asymmBracket.position.set(-0.084 * S, 0.095 * S, 0.018 * S);
    asymmBracket.rotation.z = 0.24;
    const asymmTube = makeMesh(
        'asymm_feed_tube',
        makeTaperedTube(
            [[-0.084 * S, 0.072 * S, 0.022 * S], [-0.078 * S, 0.024 * S, 0.032 * S], [-0.042 * S, 0.008 * S, 0.034 * S]],
            [0.007 * S, 0.0065 * S, 0.006 * S],
            8, 6
        ),
        matTrim
    );
    hubBone.add(asymmSiphon, asymmCap, asymmBracket, asymmTube);

    const halfCilia = Math.max(2, Math.floor(L.ciliaRows * 0.5));
    for (const side of ['l', 'r']) {
        const chain = makeBackMountWingChain(side, hubBone, {
            space: 'back_mount', wingType: 'bat_dragon', scale: S, scapulaHalfW: L.scapulaHalfW,
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen, foldAmount
        });
        const sgn = chain.sgn;

        const shCap = makeMesh(`fin_shoulder_cap_${side}`, makeRoundedBox(0.078 * S, 0.074 * S, 0.066 * S, 0.018 * S, 2, 2.5), matChitin);
        shCap.position.set(sgn * 0.028 * S, 0.018 * S, 0);
        const shPin = makeMesh(`fin_shoulder_pin_${side}`, new THREE.CylinderGeometry(L.rPin, L.rPin, 0.074 * S, 10), matHardware);
        shPin.rotation.x = Math.PI * 0.5;
        shPin.position.set(sgn * 0.022 * S, 0.014 * S, 0.004 * S);
        chain.shoulderHost.add(shCap, shPin);

        const humerusMesh = makeMesh(
            `fin_humerus_${side}`,
            makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.027 * S, 0.021 * S], 10, 8),
            matChitin
        );
        chain.shoulderHost.add(humerusMesh);

        const elKnuckle = makeMesh(`fin_elbow_knuckle_${side}`, makeRoundedBox(0.060 * S, 0.058 * S, 0.054 * S, 0.016 * S, 2, 2.5), matHardware);
        const elSpur = makeMesh(
            `fin_elbow_spur_${side}`,
            makeTaperedTube([[0, 0, 0], [sgn * 0.022 * S, 0.055 * S, 0.036 * S]], [0.012 * S, 0.004 * S], 6, 6),
            matChitin
        );
        const radiusMesh = makeMesh(
            `fin_radius_${side}`,
            makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.021 * S, 0.015 * S], 10, 8),
            matChitin
        );
        chain.elbowHost.add(elKnuckle, elSpur, radiusMesh);

        const wrKnuckle = makeMesh(`fin_wrist_knuckle_${side}`, makeRoundedBox(0.050 * S, 0.048 * S, 0.044 * S, 0.014 * S, 2, 2.5), matHardware);
        const wrSpur = makeMesh(
            `fin_wrist_spur_${side}`,
            makeTaperedTube([[0, 0, 0], [sgn * 0.038 * S, 0.078 * S, 0.034 * S]], [0.013 * S, 0.0035 * S], 8, 6),
            matCilia
        );
        const manusMesh = makeMesh(
            `fin_manus_${side}`,
            makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.015 * S, 0.006 * S], 10, 8),
            matChitin
        );
        chain.wristHost.add(wrKnuckle, wrSpur, manusMesh);

        let fIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            fIdx++;
            chain.wristHost.add(makeMesh(
                `fin_ray_${fIdx}_${side}`,
                makeTaperedTube([spar.start, spar.end], [0.0115 * S, 0.0042 * S], 8, 6),
                matChitin
            ));
            const rayTip = makeMesh(`fin_ray_tip_${fIdx}_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matCore, false);
            rayTip.position.set(spar.end[0], spar.end[1], spar.end[2]);
            chain.wristHost.add(rayTip);
        }

        for (let i = 0; i < halfCilia; i++) {
            const frac = (i + 0.5) / halfCilia;
            const wavePhase = Math.sin(frac * Math.PI * 1.35) * 0.032 * S;
            const bX = chain.radiusEndLocal[0] * frac;
            const bY = chain.radiusEndLocal[1] * frac;
            const bZ = chain.radiusEndLocal[2] * frac;
            const lenMul = 0.78 + Math.sin(frac * Math.PI) * 0.34;
            const len = L.ciliaLen * lenMul;
            const ciliaPts = [
                [bX, bY, bZ],
                [bX + sgn * len * 0.28, bY + len * 0.52, bZ + len * 0.24 + wavePhase],
                [bX + sgn * len * 0.52, bY + len * 0.74, bZ + len * 0.58 + wavePhase * 1.4]
            ];
            chain.elbowHost.add(makeMesh(
                `cilia_arm_${i + 1}_${side}`,
                makeTaperedTube(ciliaPts, [L.rCiliaBase, L.rCiliaBase * 0.55, L.rCiliaTip], 6, 5),
                matCilia
            ));
            if (i % 2 === 0) {
                const tipNod = makeMesh(`cilia_arm_nod_${i + 1}_${side}`, new THREE.SphereGeometry(0.0065 * S, 6, 6), matCore, false);
                tipNod.position.set(ciliaPts[2][0], ciliaPts[2][1], ciliaPts[2][2]);
                chain.elbowHost.add(tipNod);
            }
        }

        for (let i = 0; i < halfCilia; i++) {
            const frac = (i + 0.5) / halfCilia;
            const wavePhase = Math.cos(frac * Math.PI * 1.2) * 0.028 * S;
            const bX = chain.manusEndLocal[0] * frac;
            const bY = chain.manusEndLocal[1] * frac;
            const bZ = chain.manusEndLocal[2] * frac;
            const lenMul = 0.92 - frac * 0.32;
            const len = L.ciliaLen * lenMul;
            const ciliaPts = [
                [bX, bY, bZ],
                [bX + sgn * len * 0.42, bY + len * 0.38, bZ + len * 0.26 + wavePhase],
                [bX + sgn * len * 0.76, bY + len * 0.46, bZ + len * 0.54 + wavePhase * 1.3]
            ];
            chain.wristHost.add(makeMesh(
                `cilia_tip_${i + 1}_${side}`,
                makeTaperedTube(ciliaPts, [L.rCiliaBase * 0.88, L.rCiliaBase * 0.48, L.rCiliaTip], 6, 5),
                matCilia
            ));
            if (i % 2 === 1) {
                const tipNod = makeMesh(`cilia_tip_nod_${i + 1}_${side}`, new THREE.SphereGeometry(0.006 * S, 6, 6), matCore, false);
                tipNod.position.set(ciliaPts[2][0], ciliaPts[2][1], ciliaPts[2][2]);
                chain.wristHost.add(tipNod);
            }
        }

        makeSkinnedWingMembrane(`fin_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.24, camber: 0.032, billow: 0.022, curvesInRootBoneSpace: true, receiveShadow: false
        });

        addSocket(`thruster_fx_${side}`, chain.elbowHost, [
            chain.radiusEndLocal[0] * 0.5,
            chain.radiusEndLocal[1] * 0.5,
            0.042 * S
        ], [0, 0, 0], { accepts: ['vfx_thruster'] });

        addCollider({
            name: `col_fin_${side}`, type: 'box', parentNode: chain.elbowPivot,
            center: [chain.radiusEndLocal[0] * 0.5, chain.radiusEndLocal[1] * 0.5 - 0.12 * S, chain.radiusEndLocal[2] * 0.5],
            halfExtents: [L.radiusLen * 0.65, 0.26 * S, 0.08 * S], layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'wings' });
    addCollider({ name: 'col_fin_hub', type: 'box', parentNode: hubBone, center: [0, 0, 0], halfExtents: [0.13 * S, 0.15 * S, 0.06 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(((L.scapulaHalfW + L.humerusLen + L.radiusLen + L.manusLen) * 2).toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number((0.44 * S).toFixed(4))
        }
    });
}