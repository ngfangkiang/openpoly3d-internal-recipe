// Asset: chef_coat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Master Chef Double-Breasted Coat: vinyl-chibi tailored torso garment with articulated lapel,
// rolled/full cuffs, sleeve thermometer & tasting spoon kit, knotted neckerchief, and back martingale.

export const meta = {
    id: 'chef_coat',
    name: 'Master Chef Double-Breasted Coat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'articulated_lapel', 'culinary_uniform'],
    sceneTags: ['chef', 'coat', 'uniform', 'kitchen', 'culinary', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_white', options: ['classic_white', 'bistro_charcoal', 'royal_crimson'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        sleeveStyle: { type: 'select', group: 'structure', default: 'rolled', options: ['rolled', 'full'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasNeckerchief: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Executive Classic', values: { colorway: 'classic_white', fitClearance: 1.0, sleeveStyle: 'rolled', openAmount: 0.0, hasNeckerchief: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Line Cook Compact', values: { colorway: 'classic_white', fitClearance: 0.9, sleeveStyle: 'rolled', openAmount: 0.0, hasNeckerchief: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Maitre Full', values: { colorway: 'royal_crimson', fitClearance: 1.15, sleeveStyle: 'full', openAmount: 0.25, hasNeckerchief: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Late Bistro Service', values: { colorway: 'bistro_charcoal', fitClearance: 1.05, sleeveStyle: 'rolled', openAmount: 0.75, hasNeckerchief: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Collar Modern', values: { colorway: 'bistro_charcoal', fitClearance: 1.0, sleeveStyle: 'full', openAmount: 1.0, hasNeckerchief: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['chef_toque_hat', 'culinary_waist_apron', 'chef_knife_roll', 'brass_copper_saucepan'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_white', 'bistro_charcoal', 'royal_crimson'], 'classic_white');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const sleeveStyle = pick(options.sleeveStyle, ['rolled', 'full'], 'rolled');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasNeckerchief = options.hasNeckerchief !== undefined ? Boolean(options.hasNeckerchief) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, sleeveStyle, openAmount, hasNeckerchief, nightMode, scale: S });

    const PALETTES = {
        classic_white: {
            fabric: '#F5F2EA',
            lining: '#363C45',
            piping: '#2B313A',
            neckerchief: '#C93B4B',
            button: '#2E333B',
            brass: '#D4A24C',
            steel: '#B8C4D0',
            emissive: '#FF9E2C'
        },
        bistro_charcoal: {
            fabric: '#3A404A',
            lining: '#23272E',
            piping: '#D4A24C',
            neckerchief: '#E2C285',
            button: '#D4A24C',
            brass: '#D4A24C',
            steel: '#B8C4D0',
            emissive: '#00E5FF'
        },
        royal_crimson: {
            fabric: '#8F2936',
            lining: '#2D1E24',
            piping: '#FFF6E5',
            neckerchief: '#2F6FD6',
            button: '#FFF6E5',
            brass: '#D4A24C',
            steel: '#B8C4D0',
            emissive: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_white;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: 1
    });

    const isFullSleeve = sleeveStyle === 'full';
    const L = strictLayout({
        S,
        torsoH: 0.56 * S,
        buildWidth: roleProfile.hostBuildWidth * fitClearance,
        garmentClearance: 0.016 * S * fitClearance,
        shellThick: 0.020 * S,
        collarH: 0.068 * S,
        collarHalfW: Math.max(0.118 * S, (clr.collarHalfW || 0.115) * 0.62 * S),
        sleeveLen: (isFullSleeve ? 0.36 : 0.24) * S,
        rSleeveTop: 0.072 * S * fitClearance,
        rSleeveEnd: (isFullSleeve ? 0.052 : 0.060) * S * fitClearance,
        rButton: 0.0135 * S,
        rDial: 0.022 * S,
        bodyOffsetY: -0.27 * S
    });

    const matFabric = makeMat('mat_coat_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLining = makeMat('mat_coat_lining', 'secondary_trim', {
        color: pal.lining, roughness: 0.70, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_trim_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.62, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matNeckerchief = makeMat('mat_neckerchief', 'cloth_accent', {
        color: pal.neckerchief, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matButton = makeMat('mat_button_resin', 'secondary_trim', {
        color: pal.button, roughness: 0.42, metalness: 0.06
    });
    const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_metal_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDialGlass = makeMat('mat_dial_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matEmissivePin = makeMat('mat_emissive_pin', 'emissive_core', {
        color: pal.emissive, roughness: 0.16, metalness: 0.18,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.25 : 0.15,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.15,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chef_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.18 : w * 0.08;
            const px = cx + Math.cos(ang) * r;
            const py = cy - h * 0.10 + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#C93B4B';
        ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHEF', cx, cy + h * 0.19, w * 0.72);
    }, { size: 256, roughness: 0.65, metalness: 0.10, transparent: true });

    const matDialDecal = makeCanvasDecal('mat_thermo_dial_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#2E333B';
        ctx.lineWidth = w * 0.045;
        for (let i = 0; i <= 8; i++) {
            const ang = -Math.PI * 1.15 + (i / 8) * Math.PI * 1.30;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30);
            ctx.lineTo(cx + Math.cos(ang) * w * 0.42, cy + Math.sin(ang) * h * 0.42);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + w * 0.25, cy - h * 0.20);
        ctx.stroke();
        ctx.fillStyle = '#2E333B';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.35, metalness: 0.05, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_white;
        if (matByName.mat_coat_fabric) matByName.mat_coat_fabric.color.set(p.fabric);
        if (matByName.mat_coat_lining) matByName.mat_coat_lining.color.set(p.lining);
        if (matByName.mat_trim_piping) matByName.mat_trim_piping.color.set(p.piping);
        if (matByName.mat_neckerchief) matByName.mat_neckerchief.color.set(p.neckerchief);
        if (matByName.mat_button_resin) matByName.mat_button_resin.color.set(p.button);
        if (matByName.mat_emissive_pin) {
            matByName.mat_emissive_pin.color.set(p.emissive);
            setDayEmissive(matByName.mat_emissive_pin, p.emissive, 0.15);
            setNightEmissive(matByName.mat_emissive_pin, p.emissive, 1.25);
        }
    });

    const coatBody = makeGroup('chef_coat_body');
    coatBody.position.set(0, L.bodyOffsetY, 0);
    animGroup.add(coatBody);

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: L.buildWidth,
        waistTuck: 0.88,
        hipFlare: 1.06
    });

    // Primary shell: tailored double-breasted torso coat
    const coatShellGeo = makeConformedGarmentShell(torsoSpec, 0.0, L.torsoH * 0.96, {
        segY: 16, segA: 28, clearance: L.garmentClearance, thickness: L.shellThick, hemFlare: 0.020 * S
    });
    const coatShell = markNamedPart(makeMesh('coat_torso_shell', coatShellGeo, matFabric));
    coatBody.add(coatShell);

    // Tailored dark inner collar cavity liner (gives hollow depth in top_down & front_34)
    const topSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.94, 0);
    const neckLinerGeo = makeLatheProfile([
        [0, -0.022 * S],
        [topSlice.rx * 0.62, -0.022 * S],
        [topSlice.rx * 0.68, 0.015 * S],
        [topSlice.rx * 0.64, 0.036 * S],
        [0, 0.036 * S]
    ], 24, [1, 1, topSlice.rz / Math.max(0.05, topSlice.rx)]);
    const neckLiner = makeMesh('coat_inner_neck_liner', neckLinerGeo, matLining);
    neckLiner.position.set(0, L.torsoH * 0.93, topSlice.cz);
    coatBody.add(neckLiner);

    // Bottom hem contrast piping ring
    const hemSlice = torsoSpec.evalOuterAtY(0.02 * S, 0.004 * S);
    const hemPts = [];
    for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        hemPts.push([Math.sin(a) * (hemSlice.rx + 0.006 * S), 0.014 * S, hemSlice.cz + Math.cos(a) * (hemSlice.rz + 0.006 * S)]);
    }
    const hemPiping = markNamedPart(makeMesh('coat_hem_piping', makeTaperedTube(hemPts, 0.0085 * S, 32, 8, { closed: true }), matPiping));
    coatBody.add(hemPiping);

    // Side hem split-vent reinforcement tabs
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ventTab = makeMesh(`coat_side_vent_${tag}`, makeRoundedBox(0.014 * S, 0.075 * S, 0.032 * S, 0.004 * S, 2, 2.3), matPiping);
        ventTab.position.set(sgn * (hemSlice.rx + 0.003 * S), 0.048 * S, hemSlice.cz);
        coatBody.add(ventTab);
    }

    // Stand-up Mandarin collar (open front V-notch at +Z)
    const collarPts = [];
    const collarY = L.torsoH * 0.965;
    for (let i = 0; i <= 16; i++) {
        const a = 0.28 + (i / 16) * (Math.PI * 2 - 0.56);
        collarPts.push([
            Math.sin(a) * (topSlice.rx * 0.72),
            collarY + L.collarH * 0.42,
            topSlice.cz + Math.cos(a) * (topSlice.rz * 0.78)
        ]);
    }
    const collarBand = markNamedPart(makeMesh('mandarin_collar_band', makeTaperedTube(collarPts, L.collarH * 0.48, 28, 10, {
        profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0], capEnds: true
    }), matFabric));
    coatBody.add(collarBand);

    const collarPipingPts = collarPts.map((pt) => [pt[0] * 1.02, pt[1] + L.collarH * 0.34, pt[2] * 1.02]);
    const collarPiping = makeMesh('mandarin_collar_piping', makeTaperedTube(collarPipingPts, 0.0065 * S, 28, 8, { capEnds: true }), matPiping);
    coatBody.add(collarPiping);

    // Double-breasted front overlap placket (lower fixed section)
    const midChest = torsoSpec.evalOuterAtY(L.torsoH * 0.52, 0.009 * S);
    const placketW = midChest.rx * 1.18;
    const placketH = L.torsoH * 0.78;
    const frontPlacket = markNamedPart(makeMesh('double_breasted_placket', makeCurvedPatch(placketW, placketH, 0.015 * S, 0.24, 0.03, { segX: 12, segY: 12 }), matFabric));
    frontPlacket.position.set(0.012 * S, L.torsoH * 0.46, midChest.cz + midChest.rz - 0.004 * S);
    coatBody.add(frontPlacket);

    // Contrast vertical piping running down the double-breasted overlap seam
    const seamPts = [];
    for (let i = 0; i <= 8; i++) {
        const y = 0.03 * S + (i / 8) * (L.torsoH * 0.86);
        const pt = torsoSpec.evalOuterSurfaceAt(y, -0.34, 0.014 * S);
        seamPts.push(pt);
    }
    const placketPiping = makeMesh('placket_seam_piping', makeTaperedTube(seamPts, 0.007 * S, 16, 8, { capEnds: true }), matPiping);
    coatBody.add(placketPiping);

    // Articulated upper-right lapel flap (driven by openAmount via makeOffsetGroup)
    const lapelAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.86, -0.36, 0.010 * S);
    const lapelPivot = markNamedPart(mountPivotAtLocal('lapel_pivot', coatBody, lapelAnchor, {
        role: 'garment_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y', 'z'],
        limitsDeg: { y: [-55, 0], z: [-18, 0] },
        defaultOpenRatio: openAmount
    }));
    const lapelOffset = makeOffsetGroup(lapelPivot, 'lapel_open_offset', {
        rot: [0, -openAmount * 0.72, -openAmount * 0.16],
        pos: [0, 0, 0]
    });
    const lapelOuter = makeMesh('lapel_flap_outer', makeRoundedBox(0.115 * S, 0.135 * S, 0.014 * S, 0.005 * S, 2, 2.4), matFabric);
    lapelOuter.position.set(0.052 * S, -0.055 * S, 0.006 * S);
    const lapelFacing = makeMesh('lapel_flap_inner_facing', makeRoundedBox(0.104 * S, 0.122 * S, 0.008 * S, 0.003 * S, 2, 2.3), matPiping);
    lapelFacing.position.set(0.052 * S, -0.055 * S, -0.002 * S);
    lapelOffset.add(lapelOuter, lapelFacing);

    // Double-breasted chunky vinyl chef buttons (2 columns x 5 rows = 10 buttons)
    const buttonGeo = makeLatheProfile([
        [0, 0],
        [L.rButton * 0.45, 0],
        [L.rButton * 0.45, 0.004 * S],
        [L.rButton, 0.005 * S],
        [L.rButton * 0.92, 0.011 * S],
        [L.rButton * 0.45, 0.0135 * S],
        [0, 0.014 * S]
    ], 14);
    buttonGeo.rotateX(Math.PI * 0.5);

    const colAngles = [-0.28, 0.30];
    for (let r = 0; r < 5; r++) {
        const yBtn = L.torsoH * (0.20 + r * 0.155);
        for (let c = 0; c < 2; c++) {
            const ang = colAngles[c];
            const pos = torsoSpec.evalOuterSurfaceAt(yBtn, ang, 0.012 * S);
            const isTopRight = r === 4 && c === 0;
            const btn = makeMesh(`chef_button_r${r + 1}_c${c + 1}`, buttonGeo, matButton);
            if (isTopRight) {
                btn.position.set(0.022 * S, -0.024 * S, 0.010 * S);
                lapelOffset.add(btn);
            } else {
                btn.position.set(pos[0], pos[1], pos[2]);
                btn.rotation.y = ang;
                coatBody.add(btn);
            }
        }
    }

    // Hero Left Chest (+X) Welt Pocket, Folded Towel Tip, Embroidered Crest & Golden Star Pin
    const chestPocketPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.67, 0.50, 0.008 * S);
    const chestPocketGroup = makeGroup('chest_pocket_assembly');
    chestPocketGroup.position.set(chestPocketPos[0], chestPocketPos[1], chestPocketPos[2]);
    chestPocketGroup.rotation.y = 0.46;
    coatBody.add(chestPocketGroup);

    const chestPocket = markNamedPart(makeMesh('chest_welt_pocket', makeRoundedBox(0.095 * S, 0.092 * S, 0.016 * S, 0.005 * S, 2, 2.4), matFabric));
    const chestWelt = makeMesh('chest_pocket_welt_trim', makeRoundedBox(0.098 * S, 0.018 * S, 0.020 * S, 0.004 * S, 2, 2.4), matPiping);
    chestWelt.position.set(0, 0.040 * S, 0.003 * S);
    const pocketTowel = makeMesh('chest_pocket_towel_tip', makeRoundedBox(0.048 * S, 0.030 * S, 0.010 * S, 0.004 * S, 2, 2.2), matNeckerchief);
    pocketTowel.position.set(-0.014 * S, 0.056 * S, -0.001 * S);
    pocketTowel.rotation.z = 0.16;
    chestPocketGroup.add(chestPocket, chestWelt, pocketTowel);

    // Embroidered culinary crest patch mounted above chest pocket
    const crestPatch = makeMesh('chef_crest_patch', makeRoundedBox(0.068 * S, 0.068 * S, 0.008 * S, 0.003 * S, 2, 2.4), matFabric);
    crestPatch.position.set(0.0, 0.098 * S, -0.004 * S);
    chestPocketGroup.add(crestPatch);
    mountSurfaceDecal('chef_crest_emblem', crestPatch, matCrestDecal, [0.060 * S, 0.060 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: chestPocketGroup
    });

    // Localized glowing golden star lapel pin (<= 10% accent rule)
    const starPinBase = makeMesh('culinary_pin_bezel', makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0, 0.006 * S]
    ], 12), matBrass);
    starPinBase.rotation.x = Math.PI * 0.5;
    starPinBase.position.set(-0.044 * S, 0.098 * S, 0.002 * S);
    const starPinGem = makeMesh('culinary_pin_star_core', makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matEmissivePin, false);
    starPinGem.position.set(-0.044 * S, 0.098 * S, 0.010 * S);
    chestPocketGroup.add(starPinBase, starPinGem);

    // Tailored Left (+X) & Right (-X) Sleeves + Rolled or Full French Cuffs
    const shoulderSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.85, 0);
    let leftPocketHost = null;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shoulderGroup = makeGroup(`sleeve_assembly_${tag}`);
        shoulderGroup.position.set(sgn * (shoulderSlice.rx * 0.94), L.torsoH * 0.84, shoulderSlice.cz - 0.006 * S);
        coatBody.add(shoulderGroup);

        const capMesh = makeMesh(`sleeve_shoulder_cap_${tag}`, makeSmoothBlob(L.rSleeveTop * 1.12, {
            wSeg: 14, hSeg: 10, amp: 0.02, scaleX: 1.05, scaleY: 1.08, scaleZ: 1.05
        }), matFabric);
        shoulderGroup.add(capMesh);

        const endX = sgn * (L.sleeveLen * 0.44);
        const endY = -L.sleeveLen * 0.90;
        const endZ = 0.024 * S;
        const midX = endX * 0.52;
        const midY = endY * 0.48;
        const midZ = endZ * 0.35;

        const sleeveTube = markNamedPart(makeMesh(`coat_sleeve_${tag}`, makeTaperedTube(
            [[0, 0, 0], [midX, midY, midZ], [endX, endY, endZ]],
            [L.rSleeveTop, (L.rSleeveTop + L.rSleeveEnd) * 0.52, L.rSleeveEnd],
            14, 14, { capEnds: true }
        ), matFabric));
        shoulderGroup.add(sleeveTube);

        // Dark hollow cuff opening core at sleeve tip
        const dirVec = new THREE.Vector3(endX - midX, endY - midY, endZ - midZ).normalize();
        const cuffQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dirVec);

        const cuffGroup = makeGroup(`sleeve_cuff_group_${tag}`);
        cuffGroup.position.set(endX, endY, endZ);
        cuffGroup.quaternion.copy(cuffQuat);
        shoulderGroup.add(cuffGroup);

        const cuffCore = makeMesh(`sleeve_cuff_cavity_${tag}`, makeLatheProfile([
            [0, -0.004 * S], [L.rSleeveEnd * 0.86, -0.004 * S], [L.rSleeveEnd * 0.86, 0.020 * S], [0, 0.020 * S]
        ], 16), matLining);
        cuffGroup.add(cuffCore);

        if (isFullSleeve) {
            const frenchCuff = markNamedPart(makeMesh(`french_cuff_${tag}`, makeLatheProfile([
                [0, -0.012 * S],
                [L.rSleeveEnd * 1.16, -0.012 * S],
                [L.rSleeveEnd * 1.20, 0.028 * S],
                [L.rSleeveEnd * 1.15, 0.068 * S],
                [L.rSleeveEnd * 0.98, 0.074 * S],
                [0, 0.074 * S]
            ], 18), matFabric));
            const cuffPipe = makeMesh(`french_cuff_piping_${tag}`, makeLatheProfile([
                [0, 0.062 * S], [L.rSleeveEnd * 1.22, 0.062 * S], [L.rSleeveEnd * 1.22, 0.074 * S], [0, 0.074 * S]
            ], 18), matPiping);
            const cuffStud = makeMesh(`french_cuff_stud_${tag}`, makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8 }), matBrass);
            cuffStud.position.set(sgn * (L.rSleeveEnd * 1.18), 0.026 * S, 0.018 * S);
            cuffGroup.add(frenchCuff, cuffPipe, cuffStud);
        } else {
            const rolledCuff = markNamedPart(makeMesh(`rolled_cuff_${tag}`, makeLatheProfile([
                [0, -0.006 * S],
                [L.rSleeveEnd * 1.18, -0.006 * S],
                [L.rSleeveEnd * 1.26, 0.018 * S],
                [L.rSleeveEnd * 1.24, 0.048 * S],
                [L.rSleeveEnd * 1.06, 0.056 * S],
                [0, 0.056 * S]
            ], 18), matFabric));
            const rollTrim = makeMesh(`rolled_cuff_trim_${tag}`, makeLatheProfile([
                [0, 0.044 * S], [L.rSleeveEnd * 1.28, 0.044 * S], [L.rSleeveEnd * 1.28, 0.056 * S], [0, 0.056 * S]
            ], 18), matPiping);
            const rollTab = makeMesh(`rolled_cuff_tab_${tag}`, makeRoundedBox(0.014 * S, 0.062 * S, 0.026 * S, 0.004 * S, 2, 2.3), matPiping);
            rollTab.position.set(sgn * (L.rSleeveEnd * 1.20), 0.056 * S, 0);
            const rollBtn = makeMesh(`rolled_cuff_btn_${tag}`, makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 8 }), matBrass);
            rollBtn.position.set(sgn * (L.rSleeveEnd * 1.26), 0.076 * S, 0);
            cuffGroup.add(rolledCuff, rollTrim, rollTab, rollBtn);
        }

        // Left sleeve (+X) asymmetric thermometer & tasting spoon pocket
        if (sgn > 0) {
            const armPocket = makeGroup('sleeve_thermometer_pocket_group');
            armPocket.position.set(midX + L.rSleeveTop * 0.88, midY + 0.010 * S, midZ + 0.010 * S);
            armPocket.quaternion.copy(cuffQuat);
            shoulderGroup.add(armPocket);
            leftPocketHost = armPocket;

            const pocketBody = markNamedPart(makeMesh('sleeve_tool_pocket', makeRoundedBox(0.022 * S, 0.095 * S, 0.068 * S, 0.005 * S, 2, 2.4), matFabric));
            const pocketLip = makeMesh('sleeve_tool_pocket_trim', makeRoundedBox(0.026 * S, 0.014 * S, 0.072 * S, 0.003 * S, 2, 2.3), matPiping);
            pocketLip.position.set(0.002 * S, 0.044 * S, 0);
            armPocket.add(pocketBody, pocketLip);

            // Stainless instant-read pocket thermometer
            const thermoStem = makeMesh('pocket_thermo_stem', makeLatheProfile([
                [0, -0.020 * S], [0.005 * S, -0.020 * S], [0.005 * S, 0.088 * S], [0, 0.088 * S]
            ], 10), matSteel);
            thermoStem.position.set(0.006 * S, 0.022 * S, 0.016 * S);

            const thermoHousing = markNamedPart(makeMesh('pocket_thermo_dial_case', makeLatheProfile([
                [0, 0], [L.rDial, 0], [L.rDial * 1.04, 0.008 * S], [L.rDial * 0.96, 0.014 * S], [0, 0.014 * S]
            ], 18), matSteel));
            thermoHousing.rotation.z = -Math.PI * 0.5;
            thermoHousing.position.set(0.004 * S, 0.114 * S, 0.016 * S);

            const thermoGlass = makeMesh('pocket_thermo_glass', makeLatheProfile([
                [0, 0], [L.rDial * 0.88, 0], [L.rDial * 0.86, 0.004 * S], [0, 0.005 * S]
            ], 16), matDialGlass, false);
            thermoGlass.rotation.z = -Math.PI * 0.5;
            thermoGlass.position.set(0.018 * S, 0.114 * S, 0.016 * S);

            const thermoLed = makeMesh('pocket_thermo_led', makeSmoothBlob(0.0045 * S, { wSeg: 8, hSeg: 6 }), matEmissivePin, false);
            thermoLed.position.set(0.014 * S, 0.132 * S, 0.016 * S);

            armPocket.add(thermoStem, thermoHousing, thermoGlass, thermoLed);
            mountSurfaceDecal('pocket_thermo_dial_face', thermoHousing, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
                face: '+x', shape: 'circle', surfaceOffset: 0.0045, parent: armPocket
            });

            // Brushed brass tasting spoon tucked alongside thermometer
            const spoonHandle = makeMesh('tasting_spoon_handle', makeTaperedTube(
                [[0.004 * S, 0.010 * S, -0.016 * S], [0.006 * S, 0.088 * S, -0.018 * S], [0.012 * S, 0.112 * S, -0.020 * S]],
                [0.005 * S, 0.0045 * S, 0.006 * S], 10, 8, { profile: 'strap', aspect: 0.45, capEnds: true }
            ), matBrass);
            const spoonBowl = makeMesh('tasting_spoon_bowl', makeSmoothBlob(0.016 * S, {
                wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 0.35, scaleY: 1.25, scaleZ: 0.85
            }), matBrass);
            spoonBowl.position.set(0.014 * S, 0.126 * S, -0.020 * S);
            armPocket.add(spoonHandle, spoonBowl);
        }
    }

    // Back-3/4 Tailoring Details: Shoulder Yoke, Locker Loop, Action Pleat & Rear Martingale Half-Belt
    const backYokeSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.84, 0.008 * S);
    const backYoke = markNamedPart(makeMesh('back_shoulder_yoke', makeCurvedPatch(backYokeSlice.rx * 1.65, 0.11 * S, 0.012 * S, -0.22, 0.02, { segX: 12, segY: 8 }), matFabric));
    backYoke.position.set(0, L.torsoH * 0.84, backYokeSlice.cz - backYokeSlice.rz + 0.002 * S);
    backYoke.rotation.y = Math.PI;
    coatBody.add(backYoke);

    const backYokePipingPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = Math.PI - 0.85 + (i / 10) * 1.70;
        backYokePipingPts.push(torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.75, a, 0.012 * S));
    }
    coatBody.add(makeMesh('back_yoke_piping', makeTaperedTube(backYokePipingPts, 0.006 * S, 16, 8, { capEnds: true }), matPiping));

    // Classic back collar apron-holder locker loop
    const loopAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.96, Math.PI, 0.010 * S);
    const lockerLoop = makeMesh('back_collar_locker_loop', makeTaperedTube([
        [loopAnchor[0] - 0.022 * S, loopAnchor[1] + 0.022 * S, loopAnchor[2] + 0.006 * S],
        [loopAnchor[0] - 0.014 * S, loopAnchor[1] + 0.004 * S, loopAnchor[2] - 0.016 * S],
        [loopAnchor[0] + 0.014 * S, loopAnchor[1] + 0.004 * S, loopAnchor[2] - 0.016 * S],
        [loopAnchor[0] + 0.022 * S, loopAnchor[1] + 0.022 * S, loopAnchor[2] + 0.006 * S]
    ], 0.0065 * S, 14, 8, { capEnds: true }), matPiping);
    coatBody.add(lockerLoop);

    // Center-back vertical box pleat
    const backMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.42, Math.PI, 0.009 * S);
    const backPleat = makeMesh('back_action_pleat', makeRoundedBox(0.036 * S, L.torsoH * 0.62, 0.016 * S, 0.005 * S, 2, 2.3), matFabric);
    backPleat.position.set(0, L.torsoH * 0.42, backMid[2]);
    coatBody.add(backPleat);

    // Rear waist martingale half-belt + twin brass buttons
    const beltPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = Math.PI - 0.56 + (i / 10) * 1.12;
        beltPts.push(torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, a, 0.014 * S));
    }
    const backBelt = markNamedPart(makeMesh('back_martingale_belt', makeTaperedTube(beltPts, 0.022 * S, 16, 8, {
        profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0], capEnds: true
    }), matPiping));
    coatBody.add(backBelt);

    for (const sgn of [-1, 1]) {
        const bPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.34, Math.PI + sgn * 0.44, 0.022 * S);
        const backBtn = makeMesh(`back_belt_btn_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8 }), matBrass);
        backBtn.position.set(bPos[0], bPos[1], bPos[2]);
        coatBody.add(backBtn);
    }

    // Optional Knotted Chef Neckerchief with Swaying Skinned Tails (tassel_pivot -> tassel_1..3_bone)
    if (hasNeckerchief) {
        const scarfPts = [];
        for (let i = 0; i <= 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            scarfPts.push([
                Math.sin(a) * (topSlice.rx * 0.79),
                collarY + L.collarH * 0.16,
                topSlice.cz + Math.cos(a) * (topSlice.rz * 0.85)
            ]);
        }
        const scarfRoll = markNamedPart(makeMesh('neckerchief_collar_roll', makeTaperedTube(scarfPts, 0.020 * S, 28, 10, { closed: true }), matNeckerchief));
        coatBody.add(scarfRoll);

        const knotAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.93, 0.04, 0.024 * S);
        const scarfKnot = markNamedPart(makeMesh('neckerchief_front_knot', makeSmoothBlob(0.028 * S, {
            wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.95
        }), matNeckerchief));
        scarfKnot.position.set(knotAnchor[0], knotAnchor[1], knotAnchor[2]);
        coatBody.add(scarfKnot);

        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', coatBody, [knotAnchor[0], knotAnchor[1] - 0.012 * S, knotAnchor[2] + 0.010 * S], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 35], z: [-20, 20] }
        }));
        makeSkinnedTube('neckerchief_tail_main', [
            [0, 0, 0],
            [0.024 * S, -0.055 * S, 0.022 * S],
            [0.046 * S, -0.118 * S, 0.026 * S],
            [0.058 * S, -0.172 * S, 0.022 * S]
        ], [0.022 * S, 0.026 * S, 0.020 * S, 0.008 * S], matNeckerchief, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.34, normalHint: [0, 0, 1]
        });

        const tailShort = makeMesh('neckerchief_tail_short', makeTaperedTube([
            [0, 0, 0],
            [-0.022 * S, -0.048 * S, 0.018 * S],
            [-0.036 * S, -0.105 * S, 0.016 * S]
        ], [0.018 * S, 0.020 * S, 0.007 * S], 10, 8, {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1], capEnds: true
        }), matNeckerchief);
        tasselPivot.add(tailShort);
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    if (leftPocketHost) {
        addSocket('custom_pocket_tool', leftPocketHost, [0.010 * S, 0.055 * S, 0], [0, 0, 0], { accepts: ['tool', 'prop_small'] });
    }

    addCollider({
        name: 'col_coat_torso', type: 'box', parentNode: animGroup,
        center: [0, 0.02 * S, 0], halfExtents: [0.22 * S * fitClearance, 0.32 * S, 0.16 * S * fitClearance], layer: 'equipment'
    });
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_sleeve_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * (0.24 * S * fitClearance), 0.06 * S, 0.01 * S],
            rot: [0, 0, sgn * 0.38],
            halfExtents: [0.08 * S * fitClearance, L.sleeveLen * 0.55, 0.08 * S * fitClearance],
            layer: 'equipment'
        });
    }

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