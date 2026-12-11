// Asset: cone_megaphone_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi
// Sculpted concave megaphone horn, ergonomic grip, sound-wave arcs & showcase plinth.

export const meta = {
    id: 'cone_megaphone_icon',
    name: 'Cone Megaphone 3D UI Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'announcement_icon', 'sound_wave_beacon'],
    sceneTags: ['ui', 'icon', 'megaphone', 'cone', 'announcement', 'marketing', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'promo_coral', options: ['promo_coral', 'saas_cobalt', 'mint_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coneFlare: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        waveCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 3, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Promo Coral Megaphone', values: { colorway: 'promo_coral', accentColor: '', coneFlare: 1.0, waveCount: 3, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mint Icon', values: { colorway: 'mint_studio', accentColor: '', coneFlare: 0.84, waveCount: 1, hasPedestal: true, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cobalt Broadcast', values: { colorway: 'saas_cobalt', accentColor: '', coneFlare: 1.20, waveCount: 3, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Signal Beacon', values: { colorway: 'promo_coral', accentColor: '#00E5FF', coneFlare: 1.05, waveCount: 3, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Cobalt Icon', values: { colorway: 'saas_cobalt', accentColor: '#FF9E2C', coneFlare: 0.96, waveCount: 2, hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['notification_bell_icon', 'speech_bubble_icon', 'broadcast_radar_icon', 'trophy_badge_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['promo_coral', 'saas_cobalt', 'mint_studio'], 'promo_coral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coneFlare = clamp(options.coneFlare, 0.82, 1.22, 1.0);
    const waveCount = clampInt(options.waveCount, 0, 3, 3);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coneFlare, waveCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        promo_coral: { body: '#E0485A', trim: '#F6F4EF', metal: '#D4A24C', rubber: '#262B35', glow: '#FF9E2C' },
        saas_cobalt: { body: '#2F6FD6', trim: '#EEF3FA', metal: '#B8C4D0', rubber: '#232934', glow: '#00E5FF' },
        mint_studio: { body: '#3B8C5A', trim: '#F2F8F5', metal: '#C7D1DA', rubber: '#252F33', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.promo_coral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const coneLen = 0.56 * S;
    const coneBackX = -0.26 * S;
    const coneFrontX = coneBackX + coneLen;
    const rMouthOuter = 0.255 * coneFlare * S;
    const rMouthInner = rMouthOuter - 0.028 * S;
    const rThroat = 0.105 * S;
    const rRear = 0.118 * S;
    const plinthW = 0.78 * S;
    const plinthH = 0.14 * S;
    const plinthD = 0.52 * S;
    const iconCenterY = hasPedestal ? (plinthH + 0.50 * S) : 0.0;

    const L = strictLayout({
        S,
        coneFlare,
        waveCount,
        hasPedestal: hasPedestal ? 1 : 0,
        coneLen,
        coneBackX,
        coneFrontX,
        rMouthOuter,
        rMouthInner,
        rThroat,
        rRear,
        rPlug: 0.068 * S,
        plinthW,
        plinthH,
        plinthD,
        iconCenterY,
        labelY: iconCenterY + rMouthOuter + 0.26 * S
    });

    const matBody = makeMat('mat_megaphone_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.65
    });
    const matTrim = makeMat('mat_megaphone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.35
    });
    const matMetal = makeMat('mat_megaphone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_megaphone_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_megaphone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_megaphone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_megaphone_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121721';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const bars = [0.28, 0.56, 0.82, 0.46, 0.68, 0.34];
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < bars.length; i++) {
            const bh = (h - 56) * bars[i];
            ctx2d.fillRect(36 + i * 24, (h - bh) * 0.5, 14, bh);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BROADCAST', 202, h * 0.42, 276);
        ctx2d.fillStyle = '#9FB0C7';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('LIVE SIGNAL · 120 dB', 202, h * 0.72, 276);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matRearCapDecal = makeCanvasDecal('mat_megaphone_rear_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 14;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.19, -Math.PI * 0.22, Math.PI * 1.22);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy - w * 0.26);
        ctx2d.lineTo(cx, cy - w * 0.04);
        ctx2d.stroke();
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.promo_coral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_megaphone_body) matByName.mat_megaphone_body.color.set(p.body);
        if (matByName.mat_megaphone_trim) matByName.mat_megaphone_trim.color.set(p.trim);
        if (matByName.mat_megaphone_metal) matByName.mat_megaphone_metal.color.set(p.metal);
        if (matByName.mat_megaphone_rubber) matByName.mat_megaphone_rubber.color.set(p.rubber);
        if (matByName.mat_megaphone_glow) {
            matByName.mat_megaphone_glow.color.set(g);
            setDayEmissive(matByName.mat_megaphone_glow, g, 0.38);
            setNightEmissive(matByName.mat_megaphone_glow, g, 1.55);
        }
        if (matByName.mat_megaphone_plaque_decal) {
            setDayEmissive(matByName.mat_megaphone_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_megaphone_plaque_decal, g, 1.25);
        }
        if (matByName.mat_megaphone_rear_decal) {
            setDayEmissive(matByName.mat_megaphone_rear_decal, g, 0.20);
            setNightEmissive(matByName.mat_megaphone_rear_decal, g, 1.10);
        }
    });

    const segRadial = lodSeg(28, 16);

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matRubber
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deck = makeMesh(
            'showcase_plinth_deck',
            makeRoundedBox(L.plinthW - 0.06 * S, 0.024 * S, L.plinthD - 0.06 * S, 0.010 * S, 2, roleProfile.smoothness),
            matTrim
        );
        deck.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(deck);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.096 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemX = -0.16 * S;
        const stemBaseCollar = makeMesh(
            'showcase_stem_collar_bot',
            makeRoundedBox(0.20 * S, 0.032 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        stemBaseCollar.position.set(stemX, L.plinthH + 0.028 * S, 0);
        const stemColumn = makeMesh(
            'showcase_stem_column',
            makeRoundedBox(0.095 * S, 0.20 * S, 0.095 * S, 0.022 * S, 2, 2.5),
            matMetal
        );
        stemColumn.position.set(stemX, L.plinthH + 0.125 * S, 0);
        const stemCradle = makeMesh(
            'showcase_stem_cradle',
            makeRoundedBox(0.16 * S, 0.048 * S, 0.15 * S, 0.014 * S, 2, roleProfile.smoothness),
            matTrim
        );
        stemCradle.position.set(stemX, L.plinthH + 0.225 * S, 0);
        animGroup.add(stemBaseCollar, stemColumn, stemCradle);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.iconCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));

    const megaOffset = makeOffsetGroup(corePivot, 'megaphone_offset', { rot: [0, -0.16, 0.16] });

    const coneProfile = [
        [0, L.coneBackX],
        [L.rThroat, L.coneBackX],
        [L.rThroat * 1.08, L.coneBackX + L.coneLen * 0.14],
        [L.rThroat * 1.28, L.coneBackX + L.coneLen * 0.36],
        [L.rMouthOuter * 0.72, L.coneBackX + L.coneLen * 0.64],
        [L.rMouthOuter * 0.92, L.coneBackX + L.coneLen * 0.86],
        [L.rMouthOuter, L.coneFrontX - 0.018 * S],
        [L.rMouthOuter * 0.99, L.coneFrontX],
        [L.rMouthInner + 0.010 * S, L.coneFrontX + 0.004 * S],
        [L.rMouthInner, L.coneFrontX - 0.012 * S],
        [L.rMouthOuter * 0.62, L.coneBackX + L.coneLen * 0.62],
        [L.rThroat * 0.78, L.coneBackX + L.coneLen * 0.24],
        [0, L.coneBackX + L.coneLen * 0.22]
    ];
    const coneShell = markNamedPart(makeMesh(
        'megaphone_cone_shell',
        makeLatheProfile(coneProfile, segRadial, null, 38),
        matBody
    ));
    coneShell.rotation.z = -Math.PI * 0.5;
    megaOffset.add(coneShell);

    const lipProfile = [
        [L.rMouthInner - 0.004 * S, L.coneFrontX - 0.022 * S],
        [L.rMouthOuter + 0.018 * S, L.coneFrontX - 0.028 * S],
        [L.rMouthOuter + 0.026 * S, L.coneFrontX - 0.006 * S],
        [L.rMouthOuter + 0.018 * S, L.coneFrontX + 0.020 * S],
        [L.rMouthInner + 0.004 * S, L.coneFrontX + 0.022 * S],
        [L.rMouthInner - 0.006 * S, L.coneFrontX + 0.004 * S],
        [L.rMouthInner - 0.004 * S, L.coneFrontX - 0.022 * S]
    ];
    const mouthRim = markNamedPart(makeMesh(
        'megaphone_mouth_rim',
        makeLatheProfile(lipProfile, segRadial, null, 35),
        matTrim
    ));
    mouthRim.rotation.z = -Math.PI * 0.5;
    megaOffset.add(mouthRim);

    const bandX = L.coneBackX + L.coneLen * 0.34;
    const rBand = L.rThroat * 1.29 + 0.010 * S;
    const midBand = makeMesh(
        'megaphone_mid_band',
        makeLatheProfile([
            [rBand - 0.014 * S, bandX - 0.028 * S],
            [rBand, bandX - 0.022 * S],
            [rBand + 0.006 * S, bandX],
            [rBand, bandX + 0.022 * S],
            [rBand - 0.014 * S, bandX + 0.028 * S]
        ], segRadial, null, 35),
        matMetal
    );
    midBand.rotation.z = -Math.PI * 0.5;
    megaOffset.add(midBand);

    const rearCollar = makeMesh(
        'megaphone_rear_collar',
        makeLatheProfile([
            [L.rThroat - 0.008 * S, L.coneBackX - 0.024 * S],
            [L.rRear + 0.012 * S, L.coneBackX - 0.018 * S],
            [L.rRear + 0.014 * S, L.coneBackX + 0.024 * S],
            [L.rThroat - 0.008 * S, L.coneBackX + 0.030 * S]
        ], segRadial, null, 35),
        matTrim
    );
    rearCollar.rotation.z = -Math.PI * 0.5;
    megaOffset.add(rearCollar);

    const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rivet = makeMesh(`megaphone_rivet_${i}`, rivetGeo, matMetal);
        rivet.position.set(bandX, Math.sin(ang) * (rBand + 0.003 * S), Math.cos(ang) * (rBand + 0.003 * S));
        megaOffset.add(rivet);
    }
    rivetGeo.dispose();

    const plugX = L.coneBackX + L.coneLen * 0.42;
    const phasePlug = markNamedPart(makeMesh(
        'megaphone_phase_plug',
        makeLatheProfile([
            [0, L.coneBackX + L.coneLen * 0.18],
            [L.rPlug * 0.86, L.coneBackX + L.coneLen * 0.22],
            [L.rPlug, plugX],
            [L.rPlug * 0.72, plugX + 0.065 * S],
            [L.rPlug * 0.34, plugX + 0.105 * S],
            [0, plugX + 0.118 * S]
        ], lodSeg(20, 12), null, 35),
        matRubber
    ));
    phasePlug.rotation.z = -Math.PI * 0.5;
    megaOffset.add(phasePlug);

    const driverGlow = markNamedPart(makeMesh(
        'megaphone_driver_glow',
        makeLatheProfile([
            [L.rPlug * 0.72, plugX + 0.012 * S],
            [L.rPlug * 1.08, plugX + 0.024 * S],
            [L.rPlug * 1.08, plugX + 0.056 * S],
            [L.rPlug * 0.72, plugX + 0.066 * S]
        ], lodSeg(20, 12), null, 30),
        matGlow,
        false
    ));
    driverGlow.rotation.z = -Math.PI * 0.5;
    megaOffset.add(driverGlow);

    const driverLens = makeMesh(
        'megaphone_driver_lens',
        makeLatheProfile([
            [0, plugX + 0.128 * S],
            [L.rPlug * 0.52, plugX + 0.112 * S],
            [L.rPlug * 0.76, plugX + 0.072 * S],
            [0, plugX + 0.068 * S]
        ], lodSeg(18, 10), null, 35),
        matGlass,
        false
    );
    driverLens.rotation.z = -Math.PI * 0.5;
    megaOffset.add(driverLens);

    const rearEndX = L.coneBackX - 0.16 * S;
    const rearBody = markNamedPart(makeMesh(
        'megaphone_rear_body',
        makeLatheProfile([
            [0, rearEndX],
            [L.rRear * 0.74, rearEndX],
            [L.rRear * 0.96, rearEndX + 0.028 * S],
            [L.rRear, L.coneBackX - 0.016 * S],
            [0, L.coneBackX]
        ], segRadial, null, 35),
        matRubber
    ));
    rearBody.rotation.z = -Math.PI * 0.5;
    megaOffset.add(rearBody);

    const rearCap = makeMesh(
        'megaphone_rear_cap',
        makeLatheProfile([
            [0, rearEndX - 0.016 * S],
            [L.rRear * 0.68, rearEndX - 0.016 * S],
            [L.rRear * 0.74, rearEndX - 0.004 * S],
            [L.rRear * 0.74, rearEndX + 0.010 * S],
            [0, rearEndX + 0.010 * S]
        ], lodSeg(20, 12), null, 32),
        matMetal
    );
    rearCap.rotation.z = -Math.PI * 0.5;
    megaOffset.add(rearCap);

    const capDiameter = L.rRear * 0.68 * 2 * 0.88;
    mountSurfaceDecal('megaphone_rear_decal', rearCap, matRearCapDecal, [capDiameter, capDiameter], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: megaOffset
    });

    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(
            `megaphone_vent_rib_${i}`,
            makeRoundedBox(0.088 * S, 0.014 * S, 0.016 * S, 0.004 * S, 2, 2.4),
            matMetal
        );
        rib.position.set(L.coneBackX - 0.082 * S, (i - 1) * 0.032 * S, -(L.rRear - 0.002 * S));
        megaOffset.add(rib);
    }

    const lanyardPts = [
        [rearEndX + 0.016 * S, -L.rRear * 0.36, 0],
        [rearEndX - 0.036 * S, -L.rRear * 0.54, 0],
        [rearEndX - 0.044 * S, -L.rRear * 0.76, 0],
        [rearEndX + 0.014 * S, -L.rRear * 0.74, 0]
    ];
    const lanyardLoop = makeMesh(
        'megaphone_lanyard_loop',
        makeTaperedTube(lanyardPts, 0.012 * S, 12, 8, { widthHint: [0, 0, 1] }),
        matMetal
    );
    megaOffset.add(lanyardLoop);

    const topPod = markNamedPart(makeMesh(
        'megaphone_top_pod',
        makeRoundedBox(0.16 * S, 0.052 * S, 0.095 * S, 0.014 * S, 2, roleProfile.smoothness),
        matTrim
    ));
    topPod.position.set(L.coneBackX - 0.04 * S, L.rRear + 0.010 * S, 0);
    megaOffset.add(topPod);

    const btnPower = makeMesh(
        'megaphone_btn_power',
        makeRoundedBox(0.036 * S, 0.026 * S, 0.042 * S, 0.008 * S, 2, 2.4),
        matBody
    );
    btnPower.position.set(L.coneBackX - 0.072 * S, L.rRear + 0.038 * S, 0);
    const btnSiren = makeMesh(
        'megaphone_btn_siren',
        makeRoundedBox(0.036 * S, 0.022 * S, 0.042 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    btnSiren.position.set(L.coneBackX - 0.012 * S, L.rRear + 0.036 * S, 0);
    const statusLed = makeMesh(
        'megaphone_status_led',
        makeRoundedBox(0.064 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4),
        matGlow,
        false
    );
    statusLed.position.set(L.coneBackX - 0.04 * S, L.rRear + 0.018 * S, 0.045 * S);
    megaOffset.add(btnPower, btnSiren, statusLed);

    for (const sz of [-1, 1]) {
        const sideFin = makeMesh(
            `megaphone_side_fin_${sz > 0 ? 'f' : 'b'}`,
            makeRecessedPanel(0.14 * S, 0.048 * S, 0.028 * S, 0.010 * S, 0.012 * S, 0.004 * S, {
                upAxis: sz > 0 ? '+z' : '-z'
            }),
            matTrim
        );
        sideFin.position.set(L.coneBackX + L.coneLen * 0.18, 0, sz * (L.rThroat * 1.06 + 0.008 * S));
        megaOffset.add(sideFin);
    }

    const gripPts = [
        [L.coneBackX + 0.03 * S, -L.rThroat + 0.022 * S, 0],
        [L.coneBackX + 0.01 * S, -L.rThroat - 0.085 * S, 0],
        [L.coneBackX - 0.035 * S, -L.rThroat - 0.195 * S, 0],
        [L.coneBackX - 0.068 * S, -L.rThroat - 0.285 * S, 0]
    ];
    const gripBody = markNamedPart(makeMesh(
        'megaphone_grip_body',
        makeTaperedTube(gripPts, [0.046 * S, 0.042 * S, 0.044 * S, 0.048 * S], 14, 12, {
            profile: 'rect', aspect: 1.25, squareness: 0.45, widthHint: [0, 0, 1]
        }),
        matRubber
    ));
    megaOffset.add(gripBody);

    const gripPommel = makeMesh(
        'megaphone_grip_pommel',
        makeRoundedBox(0.118 * S, 0.040 * S, 0.088 * S, 0.014 * S, 2, roleProfile.smoothness),
        matMetal
    );
    gripPommel.position.set(L.coneBackX - 0.072 * S, -L.rThroat - 0.295 * S, 0);
    gripPommel.rotation.z = -0.22;
    megaOffset.add(gripPommel);

    const guardPts = [
        [L.coneBackX + 0.095 * S, -L.rThroat + 0.014 * S, 0],
        [L.coneBackX + 0.118 * S, -L.rThroat - 0.068 * S, 0],
        [L.coneBackX + 0.072 * S, -L.rThroat - 0.135 * S, 0],
        [L.coneBackX + 0.004 * S, -L.rThroat - 0.138 * S, 0]
    ];
    const gripGuard = makeMesh(
        'megaphone_grip_guard',
        makeTaperedTube(guardPts, 0.012 * S, 12, 8, { widthHint: [0, 0, 1] }),
        matTrim
    );
    megaOffset.add(gripGuard);

    const trigger = markNamedPart(makeMesh(
        'megaphone_trigger',
        makeRoundedBox(0.034 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matBody
    ));
    trigger.position.set(L.coneBackX + 0.056 * S, -L.rThroat - 0.058 * S, 0);
    trigger.rotation.z = -0.26;
    megaOffset.add(trigger);

    if (waveCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', megaOffset, [L.coneFrontX + 0.035 * S, 0, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['x'],
            idleMotion: { spinRpm: 10, spinAxis: 'x', bobAmpMeters: 0.010 * S, bobHz: 1.0 }
        }));
        for (let i = 0; i < waveCount; i++) {
            const rWave = (0.11 + i * 0.078) * S;
            const xOffset = (0.045 + i * 0.075) * S;
            const spanRad = (0.52 + i * 0.08) * Math.PI;
            const pts = [];
            const steps = 10;
            for (let s = 0; s <= steps; s++) {
                const t = -0.5 + (s / steps);
                const ang = t * spanRad;
                pts.push([xOffset + Math.cos(ang) * rWave * 0.42, Math.sin(ang) * rWave, 0]);
            }
            const waveRad = (0.020 - i * 0.002) * S;
            const waveMat = i === 1 ? matTrim : matGlow;
            const waveMesh = makeMesh(
                `megaphone_wave_${i + 1}`,
                makeTaperedTube(pts, [waveRad * 0.72, waveRad, waveRad * 0.72], 14, 10, { widthHint: [0, 0, 1] }),
                waveMat,
                false
            );
            waveMesh.userData.allowFloat = true;
            ringPivot.add(waveMesh);
        }
    }

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_megaphone_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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