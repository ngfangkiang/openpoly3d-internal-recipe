// Asset: red_blood_disc | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Blueprint: Clinical-lab biconcave erythrocyte (red blood cell) Web3D showcase with Evans-Fung
// lathe profile, transmembrane receptors, orbiting O2 ligands, and recessed telemetry plinth.

export const meta = {
    id: 'red_blood_disc',
    name: 'Red Blood Disc',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'scientific_specimen'],
    sceneTags: ['biology', 'hematology', 'erythrocyte', 'blood_cell', 'science', 'clinical_lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arterial_crimson', options: ['arterial_crimson', 'venous_ruby', 'clinical_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        discThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        orbitCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arterial Lab Specimen', values: { colorway: 'arterial_crimson', accentColor: '', discThickness: 0.24, orbitCount: 2, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Floating Cell', values: { colorway: 'clinical_coral', accentColor: '', discThickness: 0.18, orbitCount: 0, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand O2 Research Rig', values: { colorway: 'arterial_crimson', accentColor: '#FF9E2C', discThickness: 0.32, orbitCount: 3, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Fluorescent Venous Scan', values: { colorway: 'venous_ruby', accentColor: '#00E5FF', discThickness: 0.26, orbitCount: 3, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating O2 Carrier', values: { colorway: 'clinical_coral', accentColor: '#FF3B6B', discThickness: 0.22, orbitCount: 1, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['white_blood_cell_orb', 'dna_double_helix_stand', 'platelet_clot_cluster', 'oxygen_molecule_model'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup, makeOffsetGroup,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arterial_crimson', 'venous_ruby', 'clinical_coral'], 'arterial_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const discThickness = clamp(options.discThickness, 0.18, 0.32, 0.24);
    const orbitCount = clampInt(options.orbitCount, 0, 3, 2);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, discThickness, orbitCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        arterial_crimson: { membrane: '#C93B4B', dimple: '#9E2232', receptor: '#F5B7B1', enamel: '#EDF2F7', steel: '#B8C4D0', plinth: '#262C36', glow: '#00E5FF' },
        venous_ruby: { membrane: '#8E2438', dimple: '#621426', receptor: '#E6A8B8', enamel: '#E4EAF2', steel: '#9AA8B8', plinth: '#1E232C', glow: '#00E5FF' },
        clinical_coral: { membrane: '#E0535A', dimple: '#B8333D', receptor: '#FFF0E6', enamel: '#F7F5F0', steel: '#C4CCD4', plinth: '#2E343D', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.arterial_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rDisc: 0.36 * S,
        discT: discThickness * 1.45 * S,
        rDimple: 0.175 * S,
        rReceptor: 0.022 * S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        deckH: 0.028 * S,
        stemH: 0.18 * S,
        rStem: 0.068 * S,
        specimenY: hasPedestal ? (0.15 + 0.028 + 0.16 + 0.36) * S : 0
    });

    const matMembrane = makeMat('mat_rbc_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.42, metalness: 0.04,
        hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.24,
        aoMode: 'warm', microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.16
    });
    const matDimple = makeMat('mat_rbc_dimple', 'primary_surface', {
        color: pal.dimple, roughness: 0.34, metalness: 0.06,
        hdrClearcoat: 0.68, hdrClearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matReceptor = makeMat('mat_rbc_receptor', 'cloth_accent', {
        color: pal.receptor, roughness: 0.54, metalness: 0.04, aoMode: 'warm'
    });
    const matEnamel = makeMat('mat_lab_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_lab_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.22
    });
    const matGlass = makeMat('mat_rbc_glass_lens', 'glass_clear', {
        color: '#FFD6DC', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_o2_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arterial_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rbc_membrane) matByName.mat_rbc_membrane.color.set(p.membrane);
        if (matByName.mat_rbc_dimple) matByName.mat_rbc_dimple.color.set(p.dimple);
        if (matByName.mat_rbc_receptor) matByName.mat_rbc_receptor.color.set(p.receptor);
        if (matByName.mat_lab_enamel) matByName.mat_lab_enamel.color.set(p.enamel);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
        if (matByName.mat_lab_plinth) matByName.mat_lab_plinth.color.set(p.plinth);
        if (matByName.mat_o2_glow) {
            matByName.mat_o2_glow.color.set(g);
            setDayEmissive(matByName.mat_o2_glow, g, 0.32);
            setNightEmissive(matByName.mat_o2_glow, g, 1.45);
        }
    });

    const evalHalfY = (u) => {
        const uc = Math.min(1, Math.max(0, u));
        const u2 = uc * uc;
        const u4 = u2 * u2;
        return 0.5 * L.discT * Math.sqrt(Math.max(0, 1 - u2)) * (0.207 + 2.003 * u2 - 1.123 * u4);
    };

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.specimenY, 0], {
        role: 'energy_core',
        order: 'YXZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: hasPedestal ? 0 : 12,
            spinAxis: 'y',
            bobAmpMeters: hasPedestal ? 0 : 0.024 * S,
            bobHz: hasPedestal ? 0 : 0.75
        }
    }));

    const rbcPoseOffset = makeOffsetGroup(corePivot, 'rbc_pose_offset', {
        rot: hasPedestal ? [-0.14, 0.20, 0.05] : [-0.18, 0.28, 0.12]
    });
    const rbcFrame = makeGroup('rbc_disc_frame');
    rbcFrame.rotation.x = Math.PI * 0.5;
    rbcPoseOffset.add(rbcFrame);

    const profilePairs = [];
    const profileSteps = lodSeg(28, 18);
    for (let i = 0; i <= profileSteps; i++) {
        const phi = -Math.PI * 0.5 + (i / profileSteps) * Math.PI;
        const u = Math.cos(phi);
        const sgn = phi < 0 ? -1 : 1;
        const r = i === 0 || i === profileSteps ? 0 : u * L.rDisc;
        const y = sgn * evalHalfY(u);
        profilePairs.push([r, y]);
    }
    const rbcDiscGeo = makeLatheProfile(profilePairs, lodSeg(34, 22));
    const rbcDisc = markNamedPart(makeMesh('rbc_disc_body', rbcDiscGeo, matMembrane));
    rbcFrame.add(rbcDisc);

    const lensPairs = [];
    const lensSteps = 10;
    const lensCenterY = evalHalfY(0);
    for (let i = 0; i <= lensSteps; i++) {
        const u = (i / lensSteps) * 0.46;
        const r = i === 0 ? 0 : u * L.rDisc;
        const y = evalHalfY(u) + 0.005 * S;
        lensPairs.push([r, y]);
    }
    lensPairs.push([0, lensCenterY + 0.002 * S]);
    const dimpleLensGeo = makeLatheProfile(lensPairs, lodSeg(22, 14));
    const spectrinRingGeo = new THREE.TorusGeometry(L.rDimple * 0.88, 0.0085 * S, 8, lodSeg(24, 16));
    const hemeNodeGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);

    for (const [idx, sy] of [-1, 1].entries()) {
        const tag = idx === 1 ? 'f' : 'b';
        const lens = markNamedPart(makeMesh(`rbc_dimple_lens_${tag}`, dimpleLensGeo, matGlass, false));
        if (sy < 0) lens.rotation.x = Math.PI;
        rbcFrame.add(lens);

        const spectrin = makeMesh(`rbc_spectrin_ring_${tag}`, spectrinRingGeo, matDimple);
        spectrin.rotation.x = Math.PI * 0.5;
        spectrin.position.set(0, sy * (evalHalfY(0.42) + 0.004 * S), 0);
        rbcFrame.add(spectrin);

        const hemeNode = makeMesh(`rbc_heme_node_${tag}`, hemeNodeGeo, matDimple);
        hemeNode.scale.set(1.25, 0.42, 1.25);
        hemeNode.position.set(0, sy * (lensCenterY - 0.004 * S), 0);
        rbcFrame.add(hemeNode);
    }
    dimpleLensGeo.dispose();
    spectrinRingGeo.dispose();
    hemeNodeGeo.dispose();

    const stalkGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.008 * S, 0.018 * S], [0.013 * S, 0.028 * S], [0, 0.030 * S]
    ], 10);
    const capGeo = new THREE.SphereGeometry(L.rReceptor, 10, 8);
    const receptorAngles = [0.22, 0.98, 1.76, 2.55, 3.38, 4.18, 4.96, 5.72];
    for (let i = 0; i < receptorAngles.length; i++) {
        const ang = receptorAngles[i];
        const faceSign = i % 2 === 0 ? 1 : -1;
        const uPos = 0.68 + (i % 3) * 0.045;
        const rPos = uPos * L.rDisc;
        const yPos = faceSign * evalHalfY(uPos);
        const tiltX = (rand() - 0.5) * 0.14;
        const tiltZ = (rand() - 0.5) * 0.14;

        const stalk = makeMesh(`rbc_receptor_stalk_${i}`, stalkGeo, matDimple);
        stalk.position.set(Math.cos(ang) * rPos, yPos - faceSign * 0.010 * S, Math.sin(ang) * rPos);
        stalk.rotation.set(faceSign > 0 ? tiltX : Math.PI + tiltX, ang, tiltZ);
        rbcFrame.add(stalk);

        const cap = makeMesh(`rbc_receptor_cap_${i}`, capGeo, matReceptor);
        cap.scale.set(1.15, 0.68, 1.15);
        cap.position.set(
            Math.cos(ang) * rPos,
            yPos + faceSign * 0.022 * S,
            Math.sin(ang) * rPos
        );
        rbcFrame.add(cap);
    }
    stalkGeo.dispose();
    capGeo.dispose();

    const channelGeo = makeLatheProfile([
        [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.012 * S], [0.016 * S, 0.020 * S], [0, 0.020 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.55;
        const chan = makeMesh(`rbc_ion_channel_${i}`, channelGeo, matReceptor);
        chan.position.set(Math.cos(ang) * (L.rDisc - 0.012 * S), 0, Math.sin(ang) * (L.rDisc - 0.012 * S));
        chan.rotation.set(0, -ang, -Math.PI * 0.5);
        rbcFrame.add(chan);
    }
    channelGeo.dispose();

    let plinth = null;
    if (hasPedestal) {
        plinth = markNamedPart(makeMesh('lab_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deck = markNamedPart(makeMesh('lab_plinth_deck', makeRoundedBox(L.plinthW - 0.044 * S, L.deckH, L.plinthD - 0.044 * S, 0.014 * S, 2, roleProfile.smoothness), matEnamel));
        deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
        animGroup.add(deck);

        const rearVent = makeMesh('lab_plinth_rear_bay', makeRecessedPanel(L.plinthW * 0.52, L.plinthH * 0.54, 0.036 * S, 0.022 * S, 0.020 * S, 0.006 * S), matSteel);
        rearVent.rotation.y = Math.PI;
        rearVent.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(rearVent);

        const footGeo = makeRoundedBox(0.105 * S, 0.024 * S, 0.105 * S, 0.009 * S, 2, roleProfile.smoothness);
        const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lab_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
                foot.position.set(sx * L.plinthW * 0.39, 0.012 * S, sz * L.plinthD * 0.37);
                animGroup.add(foot);

                const rivet = makeMesh(`lab_deck_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
                rivet.position.set(sx * (L.plinthW * 0.42), L.plinthH + L.deckH - 0.002 * S, sz * (L.plinthD * 0.40));
                animGroup.add(rivet);
            }
        }
        footGeo.dispose();
        rivetGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('specimen_plaque_bezel', makeRoundedBox(0.36 * S, 0.115 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness), matSteel));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_specimen_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#101620';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#C93B4B';
            ctx2d.beginPath();
            ctx2d.ellipse(66, h * 0.5, 34, 22, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#7E1A28';
            ctx2d.beginPath();
            ctx2d.ellipse(66, h * 0.5, 16, 10, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.fillText('ERYTHROCYTE · RBC', 120, 62, w - 140);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 22px monospace';
            ctx2d.fillText('DIA 7.5 um  |  HbO2 98%', 120, 104, w - 140);
            ctx2d.fillStyle = '#253142';
            ctx2d.fillRect(120, 128, w - 156, 18);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(120, 128, (w - 156) * 0.88, 18);
        }, {
            width: 512, height: 180,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('specimen_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.088 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemBaseY = L.plinthH + L.deckH - 0.008 * S;
        const stemGeo = makeLatheProfile([
            [0, 0], [L.rStem * 1.45, 0], [L.rStem * 1.35, 0.026 * S],
            [L.rStem * 0.82, 0.042 * S], [L.rStem * 0.72, L.stemH * 0.72],
            [L.rStem * 1.05, L.stemH], [0, L.stemH]
        ], lodSeg(20, 14));
        const stem = markNamedPart(makeMesh('lab_specimen_stem', stemGeo, matSteel));
        stem.position.set(0, stemBaseY, 0);
        animGroup.add(stem);

        const collarGeo = makeLatheProfile([
            [0, 0], [L.rStem * 1.62, 0], [L.rStem * 1.56, 0.024 * S], [0, 0.024 * S]
        ], lodSeg(20, 14));
        const collarBot = makeMesh('lab_stem_collar_bot', collarGeo, matEnamel);
        collarBot.position.set(0, stemBaseY - 0.002 * S, 0);
        const collarTop = makeMesh('lab_stem_collar_top', collarGeo, matEnamel);
        collarTop.scale.set(0.76, 1, 0.76);
        collarTop.position.set(0, stemBaseY + L.stemH - 0.018 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();

        const cradleHubY = stemBaseY + L.stemH - 0.010 * S;
        const padGeo = makeRoundedBox(0.044 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const armPts = [
                [sx * 0.032 * S, cradleHubY, 0],
                [sx * 0.13 * S, cradleHubY + 0.038 * S, 0],
                [sx * 0.22 * S, L.specimenY - L.rDisc * 0.80, 0],
                [sx * 0.255 * S, L.specimenY - L.rDisc * 0.66, 0]
            ];
            const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.017 * S, 0.015 * S, 0.014 * S], 14, 10, {
                profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`lab_cradle_arm_${side}`, armGeo, matSteel));

            const pad = makeMesh(`lab_cradle_pad_${side}`, padGeo, matPlinth);
            pad.position.set(sx * 0.250 * S, L.specimenY - L.rDisc * 0.65, 0);
            pad.rotation.z = sx * -0.62;
            animGroup.add(pad);
        }
        padGeo.dispose();

        const centerPin = makeStrutBetween(
            'lab_cradle_center_pin',
            [0, cradleHubY - 0.01 * S, 0],
            [0, L.specimenY - L.rDisc + 0.022 * S, 0],
            [0.016 * S, 0.012 * S],
            matSteel,
            { embed: 0.012 * S, parent: animGroup }
        );
        if (centerPin) centerPin.userData.isSupport = true;
    }

    if (orbitCount > 0) {
        const orbitConfigs = [
            { rOrbit: L.rDisc + 0.13 * S, rot: [0.52, 0.10, 0.26], rpm: 14, bob: 0.010 * S },
            { rOrbit: L.rDisc + 0.20 * S, rot: [-0.46, 0.42, -0.34], rpm: -11, bob: 0.012 * S },
            { rOrbit: L.rDisc + 0.27 * S, rot: [0.18, -0.35, 0.62], rpm: 18, bob: 0.008 * S }
        ];
        const rO2 = 0.026 * S;
        const o2Geo = new THREE.SphereGeometry(rO2, 12, 10);

        for (let i = 0; i < orbitCount; i++) {
            const cfg = orbitConfigs[i];
            const ringPivot = markNamedPart(mountPivotAtLocal(`ring_${i + 1}_pivot`, animGroup, [0, L.specimenY, 0], {
                role: 'vfx_spinner',
                order: 'XYZ',
                axes: ['y'],
                idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y', bobAmpMeters: cfg.bob, bobHz: 0.65 + i * 0.15 }
            }));
            const ringOffset = makeOffsetGroup(ringPivot, `ring_${i + 1}_tilt_offset`, { rot: cfg.rot });
            const trackGeo = new THREE.TorusGeometry(cfg.rOrbit, 0.009 * S, 8, lodSeg(32, 20));
            const trackMesh = makeMesh(`o2_orbit_track_${i + 1}`, trackGeo, matSteel, false);
            trackMesh.userData.allowFloat = true;
            ringOffset.add(trackMesh);
            trackGeo.dispose();

            for (let m = 0; m < 2; m++) {
                const ang = m * Math.PI + i * 0.85;
                const cx = Math.cos(ang) * cfg.rOrbit;
                const cy = Math.sin(ang) * cfg.rOrbit;
                const tx = -Math.sin(ang) * 0.022 * S;
                const ty = Math.cos(ang) * 0.022 * S;

                const atomA = makeMesh(`o2_atom_${i + 1}_${m}_a`, o2Geo, matGlow, false);
                atomA.position.set(cx - tx, cy - ty, 0);
                atomA.userData.allowFloat = true;
                const atomB = makeMesh(`o2_atom_${i + 1}_${m}_b`, o2Geo, matGlow, false);
                atomB.position.set(cx + tx, cy + ty, 0);
                atomB.userData.allowFloat = true;
                ringOffset.add(atomA, atomB);

                const bond = makeStrutBetween(
                    `o2_bond_${i + 1}_${m}`,
                    [cx - tx, cy - ty, 0],
                    [cx + tx, cy + ty, 0],
                    0.007 * S,
                    matEnamel,
                    { embed: 0.006 * S, shadow: false, parent: ringOffset }
                );
                if (bond) bond.userData.allowFloat = true;
            }
        }
        o2Geo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.specimenY + L.rDisc + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(corePivot, { name: 'col_rbc_specimen', type: 'sphere', parentNode: corePivot, layer: 'prop' });
    if (hasPedestal && plinth) {
        addAutoCollider(plinth, { name: 'col_lab_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}